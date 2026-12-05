# frozen_string_literal: true

Jekyll::Hooks.register :site, :post_read do |site|
  news = site.collections["news"]
  next unless news

  # Keep explicitly inline-only announcements in site.news.
  news.docs.each do |document|
    next unless document.data["standalone"] == false

    document.define_singleton_method(:write?) { false }
    document.data["sitemap"] = false
  end
end
