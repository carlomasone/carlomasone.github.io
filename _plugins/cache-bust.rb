# based on https://distresssignal.org/busting-css-cache-with-jekyll-md5-hash
# https://gist.github.com/BryanSchuetz/2ee8c115096d7dd98f294362f6a667db
require 'digest/md5'

module Jekyll
  module CacheBust
    def bust_file_cache(file_name)
      site = @context.registers[:site]
      source = site.in_source_dir(asset_path(file_name))
      "#{file_name}?#{Digest::MD5.file(source).hexdigest}"
    end

    def bust_css_cache(file_name)
      site = @context.registers[:site]
      entrypoint = site.in_source_dir(asset_path(file_name).sub(/\.css\z/, '.scss'))
      sass_dir = site.in_source_dir(site.config.dig('sass', 'sass_dir') || '_sass')
      digest = Digest::MD5.file(entrypoint)
      digest.update(site.config['max_width'].to_s)

      Dir.glob(File.join(sass_dir, '**', '*.{scss,sass,css}')).each do |partial|
        next unless File.file?(partial)

        digest.update(partial.delete_prefix("#{sass_dir}/"))
        digest.file(partial)
      end

      "#{file_name}?#{digest.hexdigest}"
    end

    private

    def asset_path(file_name)
      file_name[file_name.index('assets/')..-1]
    end
  end
end

Liquid::Template.register_filter(Jekyll::CacheBust)
