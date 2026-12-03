class Bestelregel {
    constructor (omschrijving, aantal, prijs) {
        this.omschrijving = omschrijving;
        this.aantal = aantal;
        this.prijs = prijs;
    
    }

    berekenTotaal() {
        return this.aantal * this.prijs;
    }
}

const brokken = new Bestelregel("Brokken", 2, 5.99);
console.log(brokken.berekenTotaal());
