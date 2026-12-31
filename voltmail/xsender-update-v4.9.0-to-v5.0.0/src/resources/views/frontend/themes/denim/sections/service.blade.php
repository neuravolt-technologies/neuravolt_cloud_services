@php
$fixedSmsContent = array_values(array_filter($service_breadcrumb_content, function($item) {
    return $item->section_key === "service_breadcrumb.sms.fixed_content";
}))[0] ?? null;
$fixedWhatsappContent = array_values(array_filter($service_breadcrumb_content, function($item) {
    return $item->section_key === "service_breadcrumb.whatsapp.fixed_content";
}))[0] ?? null;
$fixedEmailContent = array_values(array_filter($service_breadcrumb_content, function($item) {
    return $item->section_key === "service_breadcrumb.email.fixed_content";
}))[0] ?? null;
@endphp

<section class="service pt-120 pb-120">
  <div class="container-fluid container-wrapper">
    <div class="row">
      <div class="col-xxl-6 col-xl-8 col-md-10 mx-auto">
        <div class="section-title d-flex flex-column align-items-center text-center">
          <h3 class="title-anim">
            {{getTranslatedArrayValue(@$service_menu_common->section_value, 'heading') }}
          </h3>
        </div>
      </div>
    </div>
    
    <div class="service-list">
      <div class="row g-4">
        @if($fixedEmailContent)
        <div class="col-xl-4 col-md-6">
          <a href="{{ route('service', ['type' => 'email']) }}" class="service-item fade-item">
            <div class="service-title">
              <span><i class="bi bi-envelope-check-fill" style="color: #2563eb;"></i></span>
              <h4>
                {{ translate($fixedEmailContent->section_value['heading']) }}
              </h4>
            </div>

            <p class="service-description">
              {{ translate($fixedEmailContent->section_value['sub_heading']) }}
            </p>
          </a>
        </div>
        @endif

        @if($fixedWhatsappContent)
        <div class="col-xl-4 col-md-6">
          <a href="{{ route('service', ['type' => 'whatsapp']) }}" class="service-item fade-item">
            <div class="service-title">
              <span><i class="bi bi-whatsapp" style="color: #25D366;"></i></span>
              <h4>
                {{ translate($fixedWhatsappContent->section_value['heading']) }}
              </h4>
            </div>

            <p class="service-description">
              {{ translate($fixedWhatsappContent->section_value['sub_heading']) }}
            </p>
          </a>
        </div>
        @endif

        @if($fixedSmsContent)
        <div class="col-xl-4 col-md-6">
          <a href="{{ route('service', ['type' => 'sms']) }}" class="service-item fade-item">
            <div class="service-title">
              <span><i class="bi bi-chat-left-dots-fill" style="color: #059669;"></i></span>
              <h4>
                {{ translate($fixedSmsContent->section_value['heading']) }}
              </h4>
            </div>

            <p class="service-description">
              {{ translate($fixedSmsContent->section_value['sub_heading']) }}
            </p>
          </a>
        </div>
        @endif
      </div>
    </div>
  </div>
</section>
