# Video Game REST API (Minecraft Players)

## Description
This project is a REST API built with Express and MySQL using Docker.  
It manages players in a video game database.

---

## How to Run

1. Install Docker
2. Run:
   docker-compose up --build

3. Open API:
   http://localhost:3000/players

4. Open phpMyAdmin:
   http://localhost:8080

---

## Database Setup

- Database: minecraft_db
- Table: players

Fields:
- id (INT, Primary Key)
- username (VARCHAR)
- level (INT)
- health (INT)
- created_at (TIMESTAMP)

---

## API Routes

GET /players → Get all players  
GET /players/:id → Get single player  
POST /players → Create player  
PUT /players/:id → Update player  
DELETE /players/:id → Delete player  

---

## Database Connection

MySQL runs in Docker and is connected using:

host: mysql  
user: root  
password: BeATiger  
database: minecraft_db