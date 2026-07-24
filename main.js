import Database from "better-sqlite3";

class CarFleetManager {
    constructor(name, year, mileage) {
        this.db = new Database("app.db")
        this.initialise_manager()
    }

    initialise_manager() {
        this.create_cars_table()
        this.insert_dummy_data()
    }

    create_cars_table() {
        this.db.exec(`
            CREATE TABLE IF NOT EXISTS cars (
                car_id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT,
                year INTEGER,
                mileage INTEGER
            )    
        `)
    }

    insert_dummy_data() {
        this.db.exec(`
            INSERT INTO cars (name, year, mileage)
            VALUES 
            ('Hyundai', 2009, 100000),
            ('Audi', 2011, 52500),
            ('Nissan', 2017, 72300),
            ('Volkswagen', 2013, 22800),
            ('Toyota', 2001, 60000)
        `)
    }

    get_records() {
        return this.db.prepare(`
            SELECT * FROM cars`).all()
    }
}

class Car {
    constructor(name, year, mileage) {
        this.name = name
        this.year = year
        this.mileage = mileage
    }
}

const cfm = new CarFleetManager()
console.log(cfm.get_records())