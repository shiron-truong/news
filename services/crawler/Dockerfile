FROM python:3.11-slim
WORKDIR /app
ENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1
RUN pip install --no-cache-dir feedparser requests python-dateutil
COPY crawler.py /app/crawler.py
CMD ["python", "/app/crawler.py"]