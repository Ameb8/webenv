FROM python:3.12-slim


# Install system dependencies
RUN apt-get update && apt-get install -y \
    default-mysql-client \
    git \
    build-essential \
    default-libmysqlclient-dev \
    pkg-config \
    gcc \
    && apt-get clean \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Install Python dependencies
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

RUN python manage.py collectstatic --noinput

CMD ["/app/wait-for-db.sh", "core-db", "python", "manage.py", "runserver", "0.0.0.0:9000"]