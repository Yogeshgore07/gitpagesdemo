# Use the lightweight official Nginx image
FROM nginx:alpine

# Remove default Nginx welcome page
RUN rm -rf /usr/share/nginx/html/*

# Copy static website files into Nginx's web root
COPY index.html styles.css script.js /usr/share/nginx/html/

# Document that the container listens on port 80
EXPOSE 80

# Keep Nginx running in the foreground
CMD ["nginx", "-g", "daemon off;"]
