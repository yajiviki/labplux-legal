(function () {
  'use strict';

  var config = window.LabPluxPolicy || {};
  var values = {
    applicationName: config.applicationName,
    tagline: config.tagline,
    developerName: config.developerName,
    policyVersion: config.policyVersion,
    effectiveDate: config.effectiveDate,
    lastUpdatedDate: config.lastUpdatedDate,
    supportEmailDisplay: config.supportEmail || 'Developer confirmation required',
    privacyEmailDisplay: config.privacyEmail || 'Developer confirmation required',
    deletionContactDisplay: config.deletionContact || 'Developer confirmation required'
  };

  document.querySelectorAll('[data-config]').forEach(function (element) {
    var key = element.getAttribute('data-config');
    if (key && values[key]) element.textContent = values[key];
  });

  document.querySelectorAll('[data-email-link]').forEach(function (element) {
    var key = element.getAttribute('data-email-link');
    var email = key && config[key];
    if (email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      element.href = 'mailto:' + email;
      element.textContent = email;
    } else {
      element.removeAttribute('href');
      element.setAttribute('aria-disabled', 'true');
    }
  });

  var menuToggle = document.querySelector('.menu-toggle');
  var navigation = document.getElementById('site-navigation');
  if (menuToggle && navigation) {
    menuToggle.addEventListener('click', function () {
      var isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!isOpen));
      navigation.classList.toggle('is-open', !isOpen);
    });
  }

  document.querySelectorAll('.site-nav a').forEach(function (link) {
    link.addEventListener('click', function () {
      if (menuToggle && navigation) {
        menuToggle.setAttribute('aria-expanded', 'false');
        navigation.classList.remove('is-open');
      }
    });
  });
}());
