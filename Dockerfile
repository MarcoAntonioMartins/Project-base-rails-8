# Use a imagem oficial do Ruby
FROM ruby:3.4.2

# Instale dependências do sistema
RUN apt-get update -qq && \
    apt-get install -y build-essential libpq-dev nodejs

# Crie um diretório para o aplicativo
WORKDIR /myapp

# Copie o Gemfile
COPY Gemfile /myapp/Gemfile

# Instale as gems
RUN bundle install

# Copie o restante do aplicativo
COPY . /myapp

# Exponha a porta 3000
EXPOSE 3000

# Comando para rodar o servidor
CMD ["rails", "server", "-b", "0.0.0.0"]
