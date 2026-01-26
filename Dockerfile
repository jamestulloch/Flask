FROM python:3.12-slim

WORKDIR /app

# Copy project files
COPY . .

# Set correct permissions for Flask to read static files and templates
RUN chmod -R 755 /app/static /app/templates \
    && find /app/static -type f -exec chmod 644 {} \; \
    && find /app/templates -type f -exec chmod 644 {} \;

# Install Python dependencies
RUN pip install --no-cache-dir -r requirements.txt

# Expose Flask port
EXPOSE 5000

CMD ["flask", "run", "--host=0.0.0.0"]

