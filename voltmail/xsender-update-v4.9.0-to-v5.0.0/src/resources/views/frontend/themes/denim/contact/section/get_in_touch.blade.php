<section class="contact pt-120 pb-120">
  <div class="container-fluid container-wrapper">
    <div class="contact-wrapper">
      <div class="row gy-5 gx-lg-5 align-items-center">
        <div class="col-xl-5 col-lg-6">
          <div class="section-title mb-4">
            <h3 class="title-anim">{{getTranslatedArrayValue(@$contact_content->section_value, 'heading') }}</h3>
            <p class="contact-lead mt-3">
              {{ translate("Tell us about your outreach goals. We'll get back within one business day with a clear plan to move forward.") }}
            </p>
          </div>

          <ul class="contact-list">
            <li>
              <div class="contact-icon-badge"><i class="bi bi-envelope"></i></div>
              <div>
                <span>{{ translate("EMAIL") }}</span>
                <a href="mailto:{{ site_settings('email') }}">{{ site_settings('email') }}</a>
              </div>
            </li>

            <li>
              <div class="contact-icon-badge"><i class="bi bi-telephone"></i></div>
              <div>
                <span>{{ translate("PHONE") }}</span>
                <a href="tel:{{ site_settings('phone') }}">{{ site_settings('phone') }}</a>
              </div>
            </li>

            <li>
              <div class="contact-icon-badge"><i class="bi bi-geo-alt"></i></div>
              <div>
                <span>{{ translate("ADDRESS") }}</span>
                <p>{{ site_settings('address') }}</p>
              </div>
            </li>
          </ul>
        </div>

        <div class="col-xl-6 offset-xl-1 col-lg-6">
          <form action="{{ route("contact.get_in_touch") }}" class="contact-form nv-contact-card" method="POST">
            @csrf
            <div class="nv-contact-grid">
              <div class="form-element nv-input-wrap">
                <i class="bi bi-person nv-input-icon" aria-hidden="true"></i>
                <input type="text" name="email_from_name" placeholder="{{ translate("Full name *") }}" class="form-control" required />
              </div>

              <div class="form-element nv-input-wrap">
                <i class="bi bi-envelope nv-input-icon" aria-hidden="true"></i>
                <input type="email" name="email_to_address" class="form-control" placeholder="{{ translate("Email *") }}" required />
              </div>
            </div>

            <div class="form-element nv-input-wrap">
              <i class="bi bi-tag nv-input-icon" aria-hidden="true"></i>
              <input type="text" name="subject" placeholder="{{ translate("Subject (e.g. Bulk Email, WhatsApp API, Pricing)") }}" value="{{ site_settings("site_name"). " get in touch contact" }}" class="form-control" />
            </div>

            <div class="form-element nv-input-wrap nv-textarea-wrap">
              <i class="bi bi-file-earmark-text nv-input-icon" aria-hidden="true"></i>
              <textarea name="message" class="form-control" rows="4" placeholder="{{ translate("Tell us about your project *") }}" required></textarea>
            </div>

            <button type="submit" class="nv-contact-submit">
              <span>{{ translate("Submit Inquiry") }}</span>
              <i class="bi bi-arrow-right" aria-hidden="true"></i>
            </button>
          </form>
        </div>
      </div>
    </div>
  </div>
</section>