# Be sure to restart your server when you modify this file.

# Configure importmap to use CDN for JavaScript packages
Rails.application.config.importmap.cache_sweepers << Rails.root.join("app/javascript")
Rails.application.config.importmap.pin_all_from "app/javascript/controllers", under: "controllers"
