# frozen_string_literal: true

require 'cgi'
require 'json'
require 'rouge'

require_relative 'rouge_4d'

LABELS = {
  '4d' => '4D',
  '4dm' => '4D',
  'c4d' => '4D',
  'plaintext' => 'Text',
  'text' => 'Text'
}.freeze

def lexer_for(language)
  case language
  when '4d', '4dm', 'c4d'
    Rouge::Lexers::FourD.new
  else
    Rouge::Lexer.find(language) || Rouge::Lexers::PlainText.new
  end
end

requests = JSON.parse($stdin.read)
responses = requests.map do |request|
  language = request.fetch('lang', '').to_s.downcase
  code = request.fetch('code', '')
  formatted = Rouge::Formatters::HTML.new.format(lexer_for(language).lex(code))
  label = LABELS.fetch(language) { language.empty? ? 'Text' : language.capitalize }

  html = %(<figure class="code-block" data-language="#{CGI.escapeHTML(label)}"><pre class="highlight" tabindex="0"><code>#{formatted}</code></pre></figure>)
  { 'html' => html }
end

$stdout.write(JSON.generate(responses))
