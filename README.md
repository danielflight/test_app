
# Run separately

## Backend Setup

Create backend directory:

```bash 
mkdir backend/
cd backend/
touch main.py requirements.txt
```

Now add to the ```main.py``` file and install the following requirements:

```bash
sudo apt update
sudo apt install fastapi uvicorn
```

Run the Backend

```bash
cd backend
uvicorn main:app --reload
```

Server runs at: http://127.0.0.1:8000
Built-in docs: http://127.0.0.1:8000/docs

## Frontend Setup

Create the frontend app:

```bash 
npx create-react-app frontend
cd frontend
npm start
```

Dev server runs at http://localhost:3000

# Run both with Docker

First, ensure Docker is installed:

```bash
sudo curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose && sudo chmod +x /usr/local/bin/docker-compose && sudo ln -sf /usr/local/bin/docker-compose /usr/bin/docker-compose
```

Then run:

```bash
sudo docker-compose up --build
```
Now, frontend runs http://localhost:3000, while the backend is hosted at http://localhost:8000 -- both inside Docker





