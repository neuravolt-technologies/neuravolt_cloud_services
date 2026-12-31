#!/usr/bin/env bash
set -e

# ========================================================
# Automated Deployment Script for neuravolt_cloud_services
# Target Server: FastPanel / Ubuntu Linux VPS
# ========================================================

DEPLOY_BRANCH="${DEPLOY_BRANCH:-main}"
SERVICE_NAME="neuravolt-cloud-website-service"
PORT="${PORT:-3080}"
REPO_URL="https://github.com/neuravolt-technologies/neuravolt_cloud_services.git"

echo "=========================================="
echo "Starting Deployment for branch: ${DEPLOY_BRANCH}"
echo "Service Name: ${SERVICE_NAME}"
echo "Assigned Port: ${PORT}"
echo "Timestamp: $(date '+%Y-%m-%d %H:%M:%S')"
echo "=========================================="

# 1. Ensure git repo and sync latest changes
echo "[1/6] Syncing latest code from branch ${DEPLOY_BRANCH}..."
git config --global --add safe.directory "$(pwd)" || true

if [ ! -d ".git" ]; then
    echo "Initializing git repository..."
    git init
    git remote add origin "${REPO_URL}" 2>/dev/null || git remote set-url origin "${REPO_URL}"
fi

git fetch origin "${DEPLOY_BRANCH}"
git reset --hard "origin/${DEPLOY_BRANCH}"
git checkout -B "${DEPLOY_BRANCH}" "origin/${DEPLOY_BRANCH}" || true

# 2. Install dependencies
echo "[2/6] Installing dependencies..."
if [ -f "package-lock.json" ]; then
    npm ci --prefer-offline --no-audit --legacy-peer-deps || npm install --legacy-peer-deps --no-audit
elif [ -f "pnpm-lock.yaml" ]; then
    pnpm install --frozen-lockfile || pnpm install
elif [ -f "package.json" ]; then
    npm install --legacy-peer-deps --no-audit
fi

# Sub-directories if applicable
if [ -d "backend" ] && [ -f "backend/package.json" ]; then
    echo "Installing backend dependencies..."
    (cd backend && npm install --legacy-peer-deps --no-audit)
fi
if [ -d "app" ] && [ -f "app/package.json" ]; then
    echo "Installing app dependencies..."
    (cd app && npm install --legacy-peer-deps --no-audit)
fi

# 3. Production Build
echo "[3/6] Running production build..."
if [ -f "package.json" ] && grep -q '"build":' package.json; then
    npm run build
fi
if [ -d "backend" ] && [ -f "backend/package.json" ]; then
    echo "Building backend..."
    (cd backend && npx prisma generate && npm run build)
fi
if [ -d "app" ] && [ -f "app/package.json" ]; then
    echo "Building app..."
    (cd app && npm run build)
fi

# 4. PM2 Process Management
echo "[4/6] Managing PM2 service: ${SERVICE_NAME} on Port ${PORT}..."
# Determine entry point
if [ -f "backend/dist/index.js" ]; then
    ENTRY="backend/dist/index.js"
elif [ -f "dist/main.js" ]; then
    ENTRY="dist/main.js"
elif [ -f "dist/index.js" ]; then
    ENTRY="dist/index.js"
elif [ -d "app" ] && [ -f "app/package.json" ]; then
    ENTRY="npm --name ${SERVICE_NAME} -- start --prefix app -- -p ${PORT}"
else
    ENTRY="dist/main.js"
fi

if command -v pm2 >/dev/null 2>&1; then
    if pm2 describe "${SERVICE_NAME}" > /dev/null 2>&1; then
        echo "Restarting existing PM2 service ${SERVICE_NAME}..."
        PORT=${PORT} pm2 restart "${SERVICE_NAME}" --update-env
    else
        echo "Starting PM2 service ${SERVICE_NAME} on port ${PORT}..."
        if [[ "$ENTRY" == npm* ]]; then
            PORT=${PORT} pm2 start $ENTRY
        else
            PORT=${PORT} pm2 start "${ENTRY}" --name "${SERVICE_NAME}" --update-env
        fi
    fi
    pm2 save
else
    echo "PM2 is not installed globally; skipping PM2 reload."
fi

# 5. Clean any stale root static files shadowing landing/ & reload nv-landing container
if [ -f "landing/index.html" ]; then
    for stale_item in index.html style.css robots.txt sitemap.xml favicon.ico favicon.png dark-fav.png assets; do
        if [ -e "${stale_item}" ] && ! git ls-files --error-unmatch "${stale_item}" >/dev/null 2>&1; then
            echo "[5/6] Removing untracked stale root file/dir '${stale_item}' shadowing landing/..."
            rm -rf "${stale_item}"
        fi
    done
fi

if command -v docker >/dev/null 2>&1 && docker ps | grep -q nv-landing; then
    echo "[5/6] Reloading nv-landing nginx cache..."
    docker exec nv-landing nginx -s reload || true
else
    echo "[5/6] Skipping nv-landing reload (not running or docker unavailable)"
fi

# 6. Sync Reach / Voltmail tracked files into live voltmail/ directory, clear Laravel cache & enforce ownership
if [ -d "voltmail/src" ]; then
    echo "[6/6] Syncing Reach (Voltmail) assets & views and refreshing Laravel caches..."
    if [ -d "voltmail/xsender-installer-v5.0.0" ]; then
        for root_file in robots.txt sitemap.xml; do
            if [ -f "voltmail/xsender-installer-v5.0.0/${root_file}" ]; then
                cp -f "voltmail/xsender-installer-v5.0.0/${root_file}" "voltmail/${root_file}"
            fi
        done

        if [ -d "voltmail/xsender-installer-v5.0.0/assets" ]; then
            if command -v rsync >/dev/null 2>&1; then
                rsync -a voltmail/xsender-installer-v5.0.0/assets/ voltmail/assets/
            else
                cp -af voltmail/xsender-installer-v5.0.0/assets/. voltmail/assets/
            fi
        fi

        if command -v rsync >/dev/null 2>&1; then
            mkdir -p voltmail/src/resources/views/frontend \
                     voltmail/src/resources/views/partials/content/additional/header \
                     voltmail/src/resources/views/admin/contact \
                     voltmail/src/resources/views/user/contact
            rsync -a voltmail/xsender-installer-v5.0.0/src/resources/views/frontend/ voltmail/src/resources/views/frontend/
            rsync -a voltmail/xsender-installer-v5.0.0/src/resources/views/partials/content/additional/header/ voltmail/src/resources/views/partials/content/additional/header/
            rsync -a voltmail/xsender-installer-v5.0.0/src/resources/views/admin/contact/ voltmail/src/resources/views/admin/contact/
            rsync -a voltmail/xsender-installer-v5.0.0/src/resources/views/user/contact/ voltmail/src/resources/views/user/contact/
        else
            cp -af voltmail/xsender-installer-v5.0.0/src/resources/views/frontend/. voltmail/src/resources/views/frontend/
            cp -af voltmail/xsender-installer-v5.0.0/src/resources/views/partials/content/additional/header/. voltmail/src/resources/views/partials/content/additional/header/
            cp -af voltmail/xsender-installer-v5.0.0/src/resources/views/admin/contact/. voltmail/src/resources/views/admin/contact/
            cp -af voltmail/xsender-installer-v5.0.0/src/resources/views/user/contact/. voltmail/src/resources/views/user/contact/
        fi

        for src_file in \
            "app/Http/Controllers/User/Contact/ContactController.php" \
            "app/Services/System/Contact/ContactService.php" \
            "routes/admin.php" \
            "routes/user.php"
        do
            if [ -f "voltmail/xsender-installer-v5.0.0/src/${src_file}" ]; then
                cp -f "voltmail/xsender-installer-v5.0.0/src/${src_file}" "voltmail/src/${src_file}"
            fi
        done
    fi

    if id "neuravolt_cl_usr" >/dev/null 2>&1; then
        chown -R neuravolt_cl_usr:neuravolt_cl_usr \
            voltmail/assets \
            voltmail/src/resources/views \
            voltmail/src/app \
            voltmail/src/routes \
            voltmail/src/storage \
            voltmail/src/bootstrap/cache || true
        for root_file in robots.txt sitemap.xml; do
            [ -f "voltmail/${root_file}" ] && chown neuravolt_cl_usr:neuravolt_cl_usr "voltmail/${root_file}" || true
        done
        chmod -R 775 voltmail/src/storage voltmail/src/bootstrap/cache || true
        su -s /bin/bash neuravolt_cl_usr -c "cd $(pwd)/voltmail/src && php artisan config:clear && php artisan cache:clear && php artisan view:clear" || true
    else
        (cd voltmail/src && php artisan config:clear && php artisan cache:clear && php artisan view:clear) || true
    fi
fi

echo "=========================================="
echo "Deployment completed successfully!"
echo "=========================================="
