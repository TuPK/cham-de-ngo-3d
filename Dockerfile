FROM nginx:1.27-alpine

# Remove default Nginx site config
RUN rm -f /etc/nginx/conf.d/default.conf

# Copy custom Nginx config optimized for static PWA, gzip & media
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy static web assets
COPY index.html tinh-thuc.html admin-tinh-thuc.html manifest.json sw.js /usr/share/nginx/html/
COPY assets/ /usr/share/nginx/html/assets/
COPY audio/ /usr/share/nginx/html/audio/
COPY css/ /usr/share/nginx/html/css/
COPY js/ /usr/share/nginx/html/js/
COPY resources/ /usr/share/nginx/html/resources/

# Ensure readable permissions
RUN chmod -R a+rX /usr/share/nginx/html

EXPOSE 80
