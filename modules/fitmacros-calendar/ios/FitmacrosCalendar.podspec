# Local Expo Modules API bridge. The application links this pod through Expo autolinking.
Pod::Spec.new do |s|
  s.name             = 'FitmacrosCalendar'
  s.version          = '0.1.0'
  s.summary          = 'System iOS date and multiple-date selection for fitmacros Lab'
  s.description      = 'A local Expo module hosting Apple DatePicker and MultiDatePicker.'
  s.homepage         = 'https://github.com/rkss25/fitmacros-glass-experience-lab'
  s.license          = { :type => 'Proprietary' }
  s.author           = 'fitmacros Lab'
  s.source           = { :git => 'https://github.com/rkss25/fitmacros-glass-experience-lab.git' }
  s.platforms        = { :ios => '16.4' }
  s.swift_version    = '5.0'
  s.static_framework = true
  s.dependency 'ExpoModulesCore'
  s.pod_target_xcconfig = { 'DEFINES_MODULE' => 'YES' }
  s.source_files = '**/*.{h,m,mm,swift}'
end
