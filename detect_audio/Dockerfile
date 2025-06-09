FROM python:3.10-slim

WORKDIR /var/task

# Install required system libs
RUN apt-get update && apt-get install -y \
    libsndfile1 \
    ffmpeg \
    wget \
    && apt-get clean && rm -rf /var/lib/apt/lists/*

# Install AWS Lambda RIC (Runtime Interface Client)
RUN pip install awslambdaric

# Copy application files
COPY requirements.txt .
RUN pip install --no-cache-dir --target . -r requirements.txt

COPY . .

# ✅ Set up bootstrap entrypoint
COPY bootstrap .
ENTRYPOINT ["/var/task/bootstrap"]
