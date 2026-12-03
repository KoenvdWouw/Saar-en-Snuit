class Bestelregel {
    constructor (omschrijving, aantal, prijs) {
        this.omschrijving = omschrijving;
        this.aantal = aantal;
        this.prijs = prijs;
    
    }

    berekenSubtotaal() {
        let totaal = 0;
         for (const regel of bestelregels) {
            totaal += regel.berekenSubtotaal();
        }   
        return totaal;

    }
}

const royalCanin = new Bestelregel("Brokken", 2, 5.99);

const whiscas = new Bestelregel("Whiscas", 1, 3.99);

const trekspeeltje = new Bestelregel("Trekspeeltje", 1, 7.99);

trekspeeltje.berekenSubtotaal = function() {
    return this.aantal * this.prijs;
}

console.log(trekspeeltje.berekenSubtotaal());



