from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import PlainTextResponse
import os

app = FastAPI()

# Allow frontend to access backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/code")
def get_code():
    return {"message": "Your code endpoint is working!"}

# @app.get("/code/{filename}", response_class=PlainTextResponse)
# def get_code(filename: str):
#     filepath = os.path.join("code_files", filename)
#     if not os.path.exists(filepath):
#         return PlainTextResponse("File not found", status_code=404)
#     with open(filepath, "r") as f:
#         return f.read()
    
CODE_DIR = "/home/tvm0867/Hobby_projects/frontend/llm-chatbot-28aug/my-app"  # Directory where your code files are stored

# @app.get("/code/{filename}", response_class=PlainTextResponse)
# def read_code_file(filename: str):
#     filepath = os.path.join(CODE_DIR, filename)
    
#     if not os.path.isfile(filepath):
#         return PlainTextResponse("File not found", status_code=404)
    
#     with open(filepath, "r") as f:
#         content = f.read()
    
#     return content

from fastapi import FastAPI, HTTPException
from fastapi.responses import PlainTextResponse, JSONResponse
import os

# app = FastAPI()

# CODE_DIR = "code"

@app.get("/code/{filename}", response_class=PlainTextResponse)
def read_code_file(filename: str):
    filepath = os.path.join(CODE_DIR, filename)
    if not os.path.isfile(filepath):
        raise HTTPException(status_code=404, detail="File not found")
    with open(filepath, "r") as f:
        return f.read()

@app.get("/list-files", response_class=JSONResponse)
def list_code_files():
    try:
        files = os.listdir(CODE_DIR)
        return {"files": sorted(files)}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

