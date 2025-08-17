
# Backend Setup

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

# Frontend Setup

Create the frontend app:

```bash 
npx create-react-app frontend
cd frontend
npm start
```

Dev server runs at http://localhost:3000




