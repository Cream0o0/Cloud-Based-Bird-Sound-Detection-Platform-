FROM public.ecr.aws/lambda/python:3.11-arm64

# Install required system libraries for OpenCV
RUN yum -y update && \
    yum -y install libGL && \
    yum clean all

# Install Python dependencies
COPY requirements.txt .
RUN pip install --upgrade pip && pip install -r requirements.txt

# Add handler code and model
COPY app.py .
COPY model.pt ./model.pt

# Set the Lambda handler
CMD ["app.lambda_handler"]