const storyData: StoryData = {
    start: {
        text: "Es ist 2024, du bist vor einer Woche an den Hansenberg gekommen und es ist noch viel neu für dich; Der Schmerz deiner 2 in Sport von Frau Völker sitzt dir noch tief im Mark deiner Knochen. Dennoch weißt du: Es muss weitergehen. Du überlegst ein bisschen und merkst, dass du Lust hast spazieren zu gehen. Du denkst an den ganz netten Jungen mit den langen Haaren. Dies führt dich zur Überlegung, ob er vllt auch Lust hätte eine Runde mit dir spazieren zu gehen.. ",
        choices: [
            { text: "Linus zum Spazierengehen fragen", next: "spazieren" },
            { text: "Deine Mutter fragen, ob das eine gute Idee ist", next: "beratung_dani" },
            { text: "Stattdessen BDG III spielen", next: "bdg3" }
        ]
    },

    beratung_dani: {
        text: "Du schilderst deiner Mutter deinen Gemütszustand. Sie fragt dich als erstes einmal, ob du ihr diesen besagten Jungen mal auf der WG-pdf zeigen kannst. Nachdem du dies getan hast schwärmt Dani von seinen Haaren und befürwortet deine Idee; sie sagt dir aber, dass du vorsichtig sein sollst: Du kennst ihn ja schließlich noch gar nicht, also solltest du dich am besten nicht auf irgendwelchen krummen Dinge einlassen!",
        choices: [
            { text: "Linus zum Spazierengehen fragen", next: "spazieren" },
            { text: "Ihn fragen, jedoch eine Dose Pfefferspray und Butterfly Messer(PCK 300) mit einpacken", next: "spazieren" },
            { text: "Error 222: Zu eepy! Wieder schlafen legen", next: "schlafen" }
        ]
    },

    schlafen: {
        text: "Du merkst wie dich langsam aber sicher eine tiefe lähmende Müdigkeit einholt, die letzen Tage waren aber wirklich mal anstrengend! Mit lautem Gähnen begibst du dich in dein cozy Bett und schließt die Augen. In der Nacht träumst du von verschieden Orten, du siehst die vielen verschachtelten Kanäle von Amsterdam, du siehst die große Kathedrale von Straßbourg, und schließlich erhaschst du noch einen Blck auf eine Silhouette, die von weitem so aus sieht, wie der Eiffelturm. Dir ist bewusst, wie wirr deine Träume auch normalerweise sind, aber trotzdem lässt dich das nicht los, und du beginnst Taro-Karten für den Traum auszulegen. ",
        choices: [
            { text: "Kartendeck 1", next: "deck1" },
            { text: "Kartendeck 2", next: "deck2" },
        ]
    },

    bdg3: {
        text: "Du öffnest das Spiel, uns siehst das Maggus online ist. Excited lädst du ihn ein, und zusammen diskutiert ihr beim Spielen über die morally gray villains, spicy outfit designs die vielen verschiedenen Wendungen und Ecken des Spiels. Irgendwann wird Magnus enthusiastischer Strom an Wörten aber zu einem Brummen in deinem Kopf und du entscheidest, dass es nun für heute genug von Sucht, digitalen Geräten und Blinkleuchten ist. Zeit endlich etwas Ruhe zu tankekn!",
        choices: [
            { text: "GREAT EEPIES", next: "schlafen" },
        ]
    },

    spazieren: {
        text: "Glücklicherweise hat Linus auch Zeit und Lust! Ihr trefft euch also unten und stridet gemeinsam los. Das Gespräch ist so interessant, dass du gar nicht mehr darauf achtest, wo ihr eigentlich langlauft, und plötzlich seid ihr auf einer hoch gelegenen Bank bei klarem Sternenhimmel gelandet. Du hinterfragst das einfach mal nicht; Viel lieber oversharst du von deinem Leben: Wie sehr du eigentlich gerne die Spirale haben würdest, du klärst Linus viel über den weiblichen Zyklus auf.. Dann erzählst du von deiner Familie, deiner Schwester, und schließlich geht das Gespräch etwas tiefer und das Thema wandelt sich bis hin zu euren alten Freundschaften. Dir macht es Spaß mit Linus zu reden, was nun?",
        choices: [
            { text: "Ihn beim Licht der Sterne in seine Augen gucken wärend er erzählt", next: "baum" },
            { text: "<<Mir ist kalt, ich würde gerne zurückgehen>>", next: "master_room" },
        ]
    },

    deck1: {
        text: "Du nimmst dir das Kartendeck und ein Buch zu Hand. Zeit herauszufinden was hinter diesem Traum stecken mag! Nur für shits und giggles natürlich(sicherlich). Als du dabei bist, die letze Karte auszulegen, merkst du, dass etwas nicht stimmt. Du spürst ein komisches Gefühl, wie einen Sog, der hinter deinem Nabel ansetzt. Das Gefühl wird immer bedrängender bis du zu deinem großen Schreck merkst wie du schrumpfst. Immer kleiner und kleiner wirst du, und der Sog zieht dich fortwährend auf die oberste der ausgelegten Karten zu. Du probierst zu Schreien doch kein Laut entweicht deiner ersticken Kehle. Das letzte was du wahrnimmst ist, wie du in die für dich riesig erscheinende Tarot-Karte hineingeworpt wirst.\n Hier ist dein Ende, du hast Dinge gesehen, die noch nicht für dich bestimmt waren, nun ist es die Verantwortung der Tarot-Götter über dein Schicksal zu richten. ",
        choices: [
            { text: "You died. Here we go again", next: "start" },
        ]
    },

    deck2: {
        text: "Das zweite Deck fühlt sich irgendwie vertrauter an. Du legst die Karten, eine nach der anderen, bis ein Bild entsteht: Zwei Gestalten, die Seite an Seite stehen, darüber ein Sternenhimmel. Doch unter den Karten pulsiert eine Kraft – fast wie eine Warnung. Du blinzelst, und für einen Moment siehst du Linus in der Symbolik der Karten. Ein Schauer läuft dir über den Rücken.",
        choices: [
            { text: "Am nächsten Tag Linus treffen", next: "spazieren" },
            { text: "Das Kartendeck schnell wegpacken", next: "start" },
        ]
    },

    baum: {
        text: "Linus redet, du hörst zu – aber eigentlich verlierst du dich längst in seinen Augen. Ohne es zu merken, seid ihr zu der Bank unter dem Baum etwas weiter unten gegangen. Der Wind rauscht sanft durch die Blätter. Linus kommt näher. Plötzlich ist er direkt vor dir. Du spürst sein warmes Atmen, dann passiert es: euer erster Kuss(Linus ist Single in diesem Parallel Universum). Dein Herz hämmert, deine Gedanken überschlagen sich. Du bist komplett überfordert – und doch fühlt es sich ein kleines bisschen richtig an ->(das ist jetzt ein großer take aber man muss ja mal gamblen)",
        choices: [
            { text: "Überfordert zurückweichen", next: "waffen" },
            { text: "Dich dem Gefühl hingeben", next: "herrscher" },
            { text: "Fluchtartig aufwachen (alles war ein Traum)", next: "start" },
        ]
    },

    waffen: {
        text: "Du greifst nach deiner Tasche, in der du vorsichtshalber Pfefferspray und Messer eingepackt hattest. Linus‘ Augen wirken plötzlich viel zu fremd, viel zu nah. Dein Herz schlägt schneller, diesmal nicht vor Aufregung, sondern vor Furcht. In einem wirren Moment sprühst du, stößt ihn weg und rennst davon. Der kalte Abendwind brennt in deinem Gesicht, während du dich in Sicherheit bringst. Gerade so bist du entkommen.",
        choices: [
            { text: "Neustart wagen", next: "start" },
        ]
    },

    herrscher: {
        text: "Du lässt dich fallen. In den Kuss, in den Moment, in Linus. Etwas verändert sich: die Luft knistert, der Himmel scheint heller zu werden. Eine Kraft, die ihr beide nicht versteht, erhebt euch. Plötzlich seht ihr das Universum selbst vor euch, und eine Stimme flüstert: 'Ihr seid auserwählt.' Zusammen haltet ihr euch an den Händen. Von nun an werdet ihr nicht nur zwei Schüler am Hansenberg sein – sondern Herrscher des Universums.",
        choices: [
            { text: "Von vorn beginnen - for shits and giggles", next: "start" },
        ]
    },

    master_room: {
        text: "Linus schaut dich etwas enttäuscht an, aber nickt verständnisvoll. Ihr tretet den Rückweg an. Auf dem Campus verabschiedet ihr euch knapp, und du spürst, dass hier noch mehr möglich gewesen wäre... oder vielleicht war es besser so.(ai ai ai)",
        choices: [
            { text: "Zurück an den Start", next: "start" },
        ]
    },
};


// Type Definitionen
interface Choice {
    text: string;
    next: string;
}

interface Scene {
    text: string;
    choices: Choice[];
}

interface StoryData {
    [key: string]: Scene;
}

class StoryGame {
    private currentScene: string;
    private storyTextEl: HTMLElement;
    private choicesEl: HTMLElement;
    private isTyping: boolean;

    constructor() {
        this.currentScene = 'start';
        this.storyTextEl = document.getElementById('storyText')!;
        this.choicesEl = document.getElementById('choicesContainer')!;
        this.isTyping = false;

        this.startGame();
    }

    startGame(): void {
        this.showScene(this.currentScene);
    }

    async showScene(sceneId: string): Promise<void> {
        if (this.isTyping) return;

        const scene = storyData[sceneId];
        if (!scene) {
            console.error('Scene not found:', sceneId);
            return;
        }

        this.currentScene = sceneId;
        this.clearChoices();

        await this.typeText(scene.text);
        this.showChoices(scene.choices);
    }

    async typeText(text: string): Promise<void> {
        this.isTyping = true;
        this.storyTextEl.innerHTML = '';

        const cursor = document.createElement('span');
        cursor.className = 'typing-cursor';
        this.storyTextEl.appendChild(cursor);

        for (let i = 0; i < text.length; i++) {
            await this.delay(30 + Math.random() * 4); // Natürlichere Geschwindigkeit 40

            const char = text[i];
            const textNode = document.createTextNode(char);
            this.storyTextEl.insertBefore(textNode, cursor);

            // Scrolle nach unten falls nötig
            this.storyTextEl.scrollTop = this.storyTextEl.scrollHeight;
        }

        await this.delay(500);
        cursor.remove();
        this.isTyping = false;
    }

    showChoices(choices: Choice[]): void {
        this.choicesEl.innerHTML = '';

        choices.forEach((choice, index) => {
            const button = document.createElement('button');
            button.className = 'choice-button';
            button.textContent = choice.text;
            button.addEventListener('click', () => this.makeChoice(choice.next));

            // Staggered Animation für Buttons
            button.style.opacity = '0';
            button.style.transform = 'translateY(20px)';

            this.choicesEl.appendChild(button);

            setTimeout(() => {
                button.style.transition = 'all 0.5s ease';
                button.style.opacity = '1';
                button.style.transform = 'translateY(0)';
            }, index * 150);
        });
    }

    clearChoices(): void {
        this.choicesEl.innerHTML = '';
    }

    makeChoice(nextScene: string): void {
        if (this.isTyping) return;

        // Disable all buttons während der Transition
        //const buttons = this.choicesEl.querySelectorAll('.choice-button');
        //buttons.forEach(btn => btn.disabled = true);

        setTimeout(() => {
            this.showScene(nextScene);
        }, 300);
    }

    delay(ms: number): Promise<void> {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

// Spiel starten wenn die Seite geladen ist
document.addEventListener('DOMContentLoaded', () => {
    new StoryGame();
});