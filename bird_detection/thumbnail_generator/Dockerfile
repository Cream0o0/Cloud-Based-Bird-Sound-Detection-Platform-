FROM public.ecr.aws/lambda/python:3.11-arm64

# Install OpenCV
RUN pip install --upgrade pip
COPY requirements.txt .
RUN pip install -r requirements.txt

# Copy handler
COPY app.py ${LAMBDA_TASK_ROOT}

# Set entry point
CMD ["app.lambda_handler"]