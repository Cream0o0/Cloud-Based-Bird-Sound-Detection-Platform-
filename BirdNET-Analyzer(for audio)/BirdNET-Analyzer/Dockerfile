FROM ubuntu:20.04

ENV DEBIAN_FRONTEND=noninteractive
WORKDIR /app

# Install system dependencies and build tools
RUN apt-get update && apt-get install -y \
    build-essential \
    libssl-dev \
    zlib1g-dev \
    libncurses5-dev \
    libncursesw5-dev \
    libreadline-dev \
    libsqlite3-dev \
    libgdbm-dev \
    libdb5.3-dev \
    libbz2-dev \
    libexpat1-dev \
    liblzma-dev \
    libffi-dev \
    tk-dev \
    wget \
    curl \
    ca-certificates \
    libsndfile1 \
    ffmpeg \
    && rm -rf /var/lib/apt/lists/*

# Install Python 3.10 from source
RUN wget https://www.python.org/ftp/python/3.10.13/Python-3.10.13.tgz && \
    tar xzf Python-3.10.13.tgz && \
    cd Python-3.10.13 && \
    ./configure --enable-optimizations && \
    make -j$(nproc) && \
    make altinstall && \
    ln -s /usr/local/bin/python3.10 /usr/bin/python && \
    ln -s /usr/local/bin/pip3.10 /usr/bin/pip && \
    cd .. && rm -rf Python-3.10*

# # Copy and install Python packages
# COPY requirements.txt .
# RUN pip install --upgrade pip && \
#     pip install --no-cache-dir -r requirements.txt

# # Copy project files
# COPY . .

# # Entrypoint for AWS Lambda
# COPY bootstrap /usr/bin/bootstrap
# RUN chmod +x /usr/bin/bootstrap

# ENTRYPOINT ["/usr/bin/bootstrap"]

# Copy files for minimal test
COPY test_handler.py .
COPY bootstrap /var/runtime/bootstrap
RUN chmod +x /var/runtime/bootstrap

# Set entrypoint
ENTRYPOINT ["/var/runtime/bootstrap"]