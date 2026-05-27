# Usamos la imagen oficial de Python ligera
FROM python:3.11-slim

# Evita que Python escriba archivos .pyc en el contenedor
ENV PYTHONDONTWRITEBYTECODE 1
# Evita que Python guarde los outputs en el buffer (hace los logs más rápidos)
ENV PYTHONUNBUFFERED 1

# Definimos el directorio de trabajo dentro del contenedor
WORKDIR /app

# Copiamos e instalamos las librerías
COPY requirements.txt /app/
RUN pip install --no-cache-dir -r requirements.txt

# Copiamos el resto del código del proyecto
COPY . /app/

# Exponemos el puerto por defecto de Django (8000)
EXPOSE 8000

# Comando para arrancar el servidor de desarrollo de Django
CMD ["python", "manage.py", "runserver", "0.0.0.0:8000"]