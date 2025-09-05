class Car {
    constructor(brand, model, year, engine, color, gps) {
        this.brand = null;
        this.model = null;
        this.year = null;
        this.engine = null;
        this.color = null;
        this.gps = null;
    }

    showDetails() {
        console.log(
            `${this.year} 
      ${this.brand} 
      ${this.model} 
      - Motor: ${this.engine}, 
      Cor: ${this.color}, 
      GPS: ${this.gps ? "Sim" : "Não"}`
        );
    }
}

// Cliente precisa lembrar a ordem e todos os parâmetros
const car1 = new Car("Toyota", "Corolla", 2024, "2.0", "Preto", true);
const car2 = new Car("Honda", "Civic", 2023, "1.5 Turbo", "Prata", false);

car1.showDetails();
car2.showDetails();


// Builder
class CarBuilder {
    constructor() {
        this.car = new Car();
    }

    setBrand(brand) {
        this.car.brand = brand;
        return this;
    }

    setModel(model) {
        this.car.model = model;
        return this;
    }

    setYear(year) {
        this.car.year = year;
        return this;
    }

    setEngine(engine) {
        this.car.engine = engine;
        return this;
    }

    setColor(color) {
        this.car.color = color;
        return this;
    }

    setGps(gps) {
        this.car.gps = gps;
        return this;
    }

    build() {
        return this.car;
    }
}


class CarTipos {
    static buildCarPasseio() {
        return new CarBuilder()
            .setBrand("Toyota")
            .setModel("Corolla")
            .setYear("2022")
            .setEngine("2.0 Flex")
            .setColor("Prata")
            .setGps("Sim")
            .build();
    }

    static buildCarTrabalho() {
        return new CarBuilder()
            .setBrand("Ford")
            .setModel("Transit Cargo Van")
            .setYear("2023")
            .setEngine("2.2 Turbo Diesel")
            .setColor("Branco")
            .setGps("Sim")
            .build();
    }

}

// Uso
const passeio = CarTipos.buildCarPasseio();
const trabalho = CarTipos.buildCarPasseio();
const corrida = new CarBuilder().setColor("Vermelho").build();

passeio.showConfig();
trabalho.showConfig();
corrida.showConfig();
