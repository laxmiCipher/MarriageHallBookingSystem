# Marriage Hall Booking Management System

Spring Boot REST API (4 layers) + Bootstrap 5 / Vanilla JavaScript frontend.
Database: **H2 (embedded, file based)** - no MySQL installation needed.

## Requirements
- JDK 17 or newer
- Maven 3.8+ (or open the folder in IntelliJ IDEA / Eclipse / VS Code / STS and run `MarriageHallApplication`)

## Run
```bash
mvn spring-boot:run
```
Open http://localhost:8080 for the UI.
Data is stored in `./data/hallbooking.mv.db` and survives restarts.
Five sample bookings are inserted on the first run only.

H2 console (to take database screenshots): http://localhost:8080/h2-console
- JDBC URL: `jdbc:h2:file:./data/hallbooking`
- User: `sa`, Password: (empty)
- Query: `SELECT * FROM MarriageHallBookings;`

## Architecture
| Layer | Package / file |
|-------|----------------|
| 4. Database | H2 table `MarriageHallBookings` (created by JPA from the entity) |
| 3. Persistence | `entity/MarriageHallBooking`, `repository/MarriageHallRepository` |
| 2. Business logic | `service/MarriageHallService`, `service/MarriageHallServiceImpl` |
| 1. Presentation | `controller/MarriageHallController`, `dto/HallBookingDTO`, `static/` UI |

Also: `exception/GlobalExceptionHandler` (JSON errors), `config/DataLoader` (sample data).

## Table: MarriageHallBookings
| Column | Type |
|--------|------|
| BookingID | INT, PK, AUTO_INCREMENT |
| CustomerName | VARCHAR(100), NOT NULL |
| HallName | VARCHAR(100), NOT NULL |
| EventDate | DATE, NOT NULL |
| HallCapacity | INT, NOT NULL |
| RentAmount | DECIMAL(10,2), NOT NULL |
| BookingStatus | VARCHAR(20), NOT NULL |

## Validation rules
- Event date must be in the future
- Hall capacity must be greater than 50
- Rent amount must be greater than 0
- Status must be CONFIRMED, PENDING or CANCELLED
- Double booking: the same hall cannot have two non-cancelled bookings on the same date

## REST API
Base path: `/api/v1/hall-bookings`

| Operation | HTTP | Path | Input | Output | Status |
|-----------|------|------|-------|--------|--------|
| HallBookAdd | POST | `/api/v1/hall-bookings` | Body: HallBookingDTO | HallBookingDTO | 201 |
| HallBookDisplay | GET | `/api/v1/hall-bookings` | none | List<HallBookingDTO> | 200 |
| HallBookGetId | GET | `/api/v1/hall-bookings/{id}` | Path: id | HallBookingDTO | 200 |
| HallBookUpdate | PUT | `/api/v1/hall-bookings/{id}` | Path: id, Body: DTO | HallBookingDTO | 200 |
| HallBookCancel | DELETE | `/api/v1/hall-bookings/{id}` | Path: id | none | 204 |
| Rep: Dates | GET | `/api/v1/hall-bookings/reports/dates` | `start`, `end` (yyyy-MM-dd) | List<HallBookingDTO> | 200 |
| Rep: Capacity | GET | `/api/v1/hall-bookings/reports/capacity` | `minCapacity` | List<HallBookingDTO> | 200 |
| Rep: Status | GET | `/api/v1/hall-bookings/reports/status` | `status` | List<HallBookingDTO> | 200 |

Error codes: 400 validation / bad input, 404 booking not found, 409 double booking.

### Example calls
```bash
curl -X POST http://localhost:8080/api/v1/hall-bookings -H "Content-Type: application/json" \
  -d '{"customerName":"Kiran Hegde","hallName":"Lotus Garden Hall","eventDate":"2027-03-14","hallCapacity":150,"rentAmount":45000,"bookingStatus":"CONFIRMED"}'

curl http://localhost:8080/api/v1/hall-bookings
curl "http://localhost:8080/api/v1/hall-bookings/reports/capacity?minCapacity=300"
curl "http://localhost:8080/api/v1/hall-bookings/reports/status?status=pending"
curl -X DELETE http://localhost:8080/api/v1/hall-bookings/1 -i
```

## Git
```bash
git init
git add .
git commit -m "Marriage hall booking: Spring Boot API with H2 and Bootstrap UI"
```
---
---

## Live Project

**Live Website:** [Marriage Hall Booking Management System](https://marriagehallbookingsystem-production-4573b48b.up.railway.app)

Click the link above to access the deployed application.

---

##Project Output
#1.
<img width="1901" height="917" alt="Screenshot 2026-12-01 190531" src="https://github.com/user-attachments/assets/2fc6f0a0-bd3a-4236-a466-536959628cb6" />
#2.
<img width="1917" height="926" alt="Screenshot 2026-12-01 191152" src="https://github.com/user-attachments/assets/84e9867a-c216-4fb5-8c71-b49c20737857" />
#3.
<img width="1847" height="782" alt="Screenshot 2026-12-01 191300" src="https://github.com/user-attachments/assets/904cc66a-5a54-4d24-92fb-d2b39a4240c8" />
#4
<img width="1676" height="295" alt="Screenshot 2026-12-01 191320" src="https://github.com/user-attachments/assets/6a5fda6c-71a3-4b97-8541-8e0ba6254d24" />
#5
<img width="1732" height="920" alt="Screenshot 2026-12-01 191418" src="https://github.com/user-attachments/assets/a716315e-f128-4bbd-9e32-676cabe98e23" />
