// Impuls-Begleiterin: reagiert auf die Antworten der Teilnehmenden mit Impulsen aus den 13 Kapiteln.
// Alle Texte in eigener Sprache, ohne Inhalte oder Begriffe aus fremden Lizenzprogrammen.
window.KK = window.KK || {};
(function(){
const C = [
 {t:'Das Steuer in der Hand',
  imp:['Schreib eine Situation auf, in der du gerade wartest, dass sich etwas von aussen ändert. Welcher kleinste Teil davon liegt in deiner Hand?','Frag dich heute dreimal: «Was kann ich jetzt wählen?» Schon die Frage verschiebt den Blick vom Ausgeliefertsein zum Gestalten.','Nimm dir eine Sache vor, die du seit Tagen aufschiebst, und mach nur den ersten Handgriff. Nicht mehr.','Ersetze heute einmal «Ich muss» durch «Ich entscheide mich für». Spür nach, was sich verändert.'],
  warum:['Das Gehirn erholt sich, sobald es wieder Einfluss spürt. Ohnmacht kostet mehr Energie als jede Aufgabe.','Wer nur reagiert, bleibt im Alarmmodus. Ein bewusster eigener Schritt schaltet den Kopf auf Gestalten um.','Kleine Entscheidungen, die du selbst triffst, stärken das Vertrauen, dass dein Handeln etwas bewirkt.'],
  nutzen:['Du findest auch in schwierigen Situationen wieder einen Hebel, den du selbst bewegen kannst.','Du erlebst dich nicht mehr als Spielball, sondern als jemand, der Schritt für Schritt steuert.','Du sparst Kraft, weil du sie dort einsetzt, wo sie wirklich etwas bewegt.'],
  merk:['Ich kann nicht alles ändern. Aber ich kann wählen, wie ich weitergehe.','Mein nächster Schritt gehört mir.','Wer wählt, statt zu warten, gewinnt Kraft zurück.','Das Steuer liegt in meiner Hand, auch wenn das Wetter nicht meins ist.'],
  br:'Im Kapitel «Das Steuer in der Hand» finden wir gemeinsam heraus, wo du wieder selbst entscheiden kannst und wie aus Warten Gestalten wird.'},
 {t:'Klarheit statt mehr Leistung',
  imp:['Formuliere dein Ziel als Gefühl: Wie willst du dich in 13 Wochen fühlen, wenn du morgens aufwachst?','Streich auf deiner heutigen Liste eine Sache, die nicht wirklich zu deinem Ziel beiträgt.','Frag dich vor der nächsten Aufgabe: «Wofür mache ich das?» Wenn keine Antwort kommt, darf sie warten.','Schreib drei Dinge auf, die dir in den letzten Wochen Freude gemacht haben. Dort liegt oft der Hinweis, wohin es gehen darf.'],
  warum:['Mehr tun fühlt sich produktiv an, bringt aber oft nur mehr Müdigkeit. Klarheit zeigt dem Gehirn, wofür sich Energie lohnt.','Ein Ziel, das du fühlen kannst, zieht dich an. Ein Ziel, das nur auf dem Papier steht, schiebt dich an und erschöpft.','Dein Kopf filtert, was zu deinem Ziel passt. Je klarer das Bild, desto leichter findest du den Weg.'],
  nutzen:['Du investierst deine Kraft in das, was dir wirklich wichtig ist, und lässt Unwichtiges los.','Du spürst wieder, wofür du aufstehst, und nicht nur, was erledigt werden muss.','Deine Tage werden ruhiger, weil du weniger, aber Wesentliches tust.'],
  merk:['Nicht mehr, sondern klarer.','Wer weiss, wofür, findet den Weg.','Mein Ziel ist ein Gefühl, kein Pensum.','Klarheit spart mehr Kraft als jede Anstrengung.'],
  br:'Im Kapitel «Klarheit statt mehr Leistung» entwickeln wir gemeinsam ein Ziel, das sich gut anfühlt und dich trägt, statt dich anzutreiben.'},
 {t:'Wer trägt eigentlich dich?',
  imp:['Nenne drei Menschen, die dich stärken, und schreib einem davon heute eine kurze Nachricht.','Nimm heute ein Hilfsangebot an, ohne es kleinzureden. Ein schlichtes «Danke, gern» genügt.','Frag dich ehrlich: Wen trage ich gerade alles? Und wer trägt mich?','Sag heute einmal «Ich brauche…» statt «Es geht schon».'],
  warum:['Wer immer trägt, verliert irgendwann den Boden unter den eigenen Füssen. Auch Starke brauchen Halt.','Unterstützung anzunehmen ist keine Schwäche. Für das Nervensystem bedeutet sie Sicherheit und Erholung.','Ein Selbstbild als «die, die alles trägt» kann stolz machen und gleichzeitig erschöpfen.'],
  nutzen:['Du verteilst Gewicht auf mehrere Schultern und hast wieder Kraft für das, was dir wichtig ist.','Beziehungen werden echter, weil Geben und Nehmen wieder in Balance kommen.','Du erlaubst dir, auch einmal getragen zu werden.'],
  merk:['Auch wer trägt, darf getragen werden.','Hilfe annehmen ist Stärke.','Ich muss nicht alles allein schaffen.','Meine Kraft wächst, wenn ich sie teilen darf.'],
  br:'Im Kapitel «Wer trägt eigentlich dich?» schauen wir gemeinsam auf dein Selbstbild und darauf, wie du Unterstützung zulassen kannst.'},
 {t:'Alte Muster erkennen',
  imp:['Beobachte heute: Wann sagst du Ja, obwohl du Nein meinst? Nur beobachten, noch nichts ändern.','Vervollständige den Satz: «Ich bin nur etwas wert, wenn…» Lies ihn danach laut. Stimmt er noch?','Wähle eine Gewohnheit, die dich müde macht, und frag dich: Wann habe ich das gelernt, und wozu war es damals gut?','Ersetze ein automatisches «Klar, mach ich» heute durch «Ich schaue und melde mich».'],
  warum:['Viele Muster haben wir früh gelernt, um dazuzugehören. Sie laufen automatisch, bis wir sie bewusst bemerken.','Was das Gehirn tausendmal wiederholt hat, fühlt sich normal an, auch wenn es uns längst schadet.','Ein Muster zu erkennen ist der erste Schritt, um es freundlich neu zu schreiben.'],
  nutzen:['Du verstehst, warum du in bestimmten Situationen immer gleich reagierst, und gewinnst Wahlfreiheit.','Du hörst auf, dich für deine Reaktionen zu verurteilen, und beginnst, sie zu verändern.','Du sparst Energie, die alte Gewohnheiten unbemerkt verbraucht haben.'],
  merk:['Was ich erkenne, muss mich nicht mehr steuern.','Alte Muster waren einmal Schutz. Heute darf ich neu wählen.','Ich bin nicht meine Gewohnheiten.','Jedes Nein zu einem alten Muster ist ein Ja zu mir.'],
  br:'Im Kapitel «Alte Muster erkennen» gehen wir gemeinsam deinen Prägungen auf die Spur und schreiben sie liebevoll neu.'},
 {t:'Innere Haltung, äussere Wirkung',
  imp:['Bevor du in das nächste schwierige Gespräch gehst: Atme zweimal tief aus und frag dich, mit welcher Haltung du hineingehen willst.','Wähle für heute ein Wort für deine Haltung, zum Beispiel «ruhig», «klar» oder «offen», und schreib es auf einen Zettel.','Wenn dich heute etwas reizt: Zähle innerlich bis fünf, bevor du antwortest.','Frag dich in einem Konflikt: Was braucht die andere Person gerade wirklich?'],
  warum:['Andere spüren deine Haltung, bevor sie deine Worte hören. Das Gehirn liest Stimme, Körper und Blick in Sekundenbruchteilen.','Wer gereizt ist, sieht im anderen schnell einen Gegner. Eine bewusste Haltung öffnet wieder den Blick.','Haltung ist eine Entscheidung, die du jeden Tag neu treffen kannst, unabhängig von den Umständen.'],
  nutzen:['Gespräche werden ruhiger und klarer, weil du nicht mehr nur reagierst.','Konflikte kosten dich weniger Kraft, weil du dich nicht mitreissen lässt.','Du wirkst so, wie du wirken möchtest, auch an schwierigen Tagen.'],
  merk:['Meine Haltung spricht, bevor ich spreche.','Ich wähle, wie ich einem Menschen begegne.','Ruhe ist ansteckend.','Klar in der Sache, warm im Ton.'],
  br:'Im Kapitel «Innere Haltung, äussere Wirkung» üben wir gemeinsam, wie du auch in Spannungen bei dir bleibst und klar wirkst.'},
 {t:'Deine stillen Kraftquellen',
  imp:['Erinnere dich an eine schwierige Zeit, die du gemeistert hast. Welche Stärke hat dich damals getragen?','Schreib heute drei Dinge auf, die dir gelungen sind, auch wenn sie klein waren.','Frag einen Menschen, der dich gut kennt: «Was schätzt du an mir?» und hör einfach zu.','Nimm dir fünf Minuten für etwas, das dich als Kind glücklich gemacht hat.'],
  warum:['Das Gehirn merkt sich Schwieriges leichter als Gelungenes. Bewusstes Hinschauen auf Stärken gleicht das aus.','In jedem Menschen stecken Fähigkeiten, die im Alltag leise bleiben. Erst wenn wir sie benennen, werden sie verfügbar.','Wer seine Kraftquellen kennt, findet in schweren Momenten schneller zu ihnen zurück.'],
  nutzen:['Du erinnerst dich an das, was dich schon einmal getragen hat, und vertraust dir wieder mehr.','Du hast eine kleine Schatzkiste an Stärken für schwierige Tage.','Dein Blick auf dich selbst wird freundlicher und realistischer.'],
  merk:['Was mich schon einmal getragen hat, ist noch da.','Meine Stärken sind leise, aber sie sind da.','Ich habe schon vieles geschafft.','In mir steckt mehr Kraft, als ich gerade spüre.'],
  br:'Im Kapitel «Deine stillen Kraftquellen» entdecken wir gemeinsam die Stärken, die in dir wohnen, und wie du sie bewusst nutzt.'},
 {t:'Energie bewusst gestalten',
  imp:['Plane morgen eine echte Pause ein, ohne Handy, und schütze sie wie einen wichtigen Termin.','Wähle heute eine Aufgabe, die du bewusst nicht machst, und beobachte, was passiert.','Teile deinen Tag in drei Abschnitte und frag dich nach jedem: Hat er Kraft gegeben oder gekostet?','Geh heute zehn Minuten nach draussen und lass den Blick in die Weite schweifen.'],
  warum:['Energie lässt sich nicht nur verwalten, sondern gestalten. Wer nur Löcher stopft, läuft irgendwann leer.','Dein Nervensystem braucht Wechsel zwischen Anspannung und Erholung. Ohne Pausen bleibt es im Alarm.','Wenn alles gleich wichtig scheint, entscheidet am Ende die Erschöpfung. Eine bewusste Auswahl gibt dir die Steuerung zurück.'],
  nutzen:['Du hast am Abend noch Kraft für dich und die Menschen, die dir wichtig sind.','Du erkennst, was dich auflädt und was dich leert, und kannst bewusst gegensteuern.','Dein Tag bekommt einen Rhythmus, der dich trägt, statt dich auszulaugen.'],
  merk:['Nicht alles, was dringend ist, ist meins.','Pausen sind kein Luxus. Sie sind mein Treibstoff.','Ich gestalte meine Energie, bevor sie mich gestaltet.','Weniger, aber bewusster.'],
  br:'In den Kapiteln «Energie bewusst gestalten» und «Loslassen und wachsen» finden wir gemeinsam heraus, was du wirklich tragen willst und wie du den Rest mit gutem Gewissen abgibst.'},
 {t:'Die Stimme der Stille',
  imp:['Nimm dir heute drei Minuten ohne Handy und frag dich: Was weiss ich eigentlich schon?','Leg vor dem Einschlafen eine Hand aufs Herz und atme fünfmal langsam aus.','Mach eine Tätigkeit heute ganz bewusst: Kaffee trinken, Hände waschen, gehen. Nur das.','Schalte für eine Stunde alle Benachrichtigungen aus und spür, was sich verändert.'],
  warum:['In der Stille wird hörbar, was im Lärm untergeht. Das Gehirn ordnet sich, wenn es nicht ständig neue Reize bekommt.','Ständige Unterbrechungen halten den Kopf im Alarm. Kurze stille Momente geben ihm die Chance, herunterzufahren.','Deine innere Stimme spricht leise. Sie braucht Raum, um gehört zu werden.'],
  nutzen:['Du triffst Entscheidungen aus deiner Mitte, nicht aus der Hektik heraus.','Du schläfst ruhiger, weil dein Kopf tagsüber Pausen bekommt.','Du hörst wieder, was du wirklich brauchst.'],
  merk:['In der Stille höre ich mich wieder.','Drei Minuten Ruhe sind ein Geschenk an mich.','Was laut ist, ist nicht immer wichtig.','Meine innere Stimme verdient Gehör.'],
  br:'Im Kapitel «Die Stimme der Stille» üben wir gemeinsam, wie du im vollen Alltag Inseln der Ruhe findest und deiner inneren Führung vertraust.'},
 {t:'Vertrauen statt Kontrolle',
  imp:['Wähle eine Aufgabe, die du ungern machst, und probiere bewusst eine neue Haltung dazu, zum Beispiel Neugier statt Widerstand.','Frag dich heute in einer schwierigen Situation: Wo könnte ich Vertrauen statt Kontrolle wählen?','Beginne den Tag mit dem Satz: «Heute darf etwas gut werden.»','Schreib eine Situation auf, die dich ärgert, und finde einen zweiten Blickwinkel darauf.'],
  warum:['Gleiche Umstände, anderer Blick, anderes Ergebnis. Was wir erwarten, beeinflusst, was wir wahrnehmen.','Angst verengt den Blick, Vertrauen weitet ihn. Das Gehirn findet Lösungen leichter, wenn es sich sicher fühlt.','Haltung wirkt wie ein Filter: Sie entscheidet, welche Möglichkeiten du überhaupt siehst.'],
  nutzen:['Du entdeckst Möglichkeiten, die du vorher übersehen hast.','Schwierige Aufgaben werden leichter, weil du ihnen anders begegnest.','Du gewinnst Gelassenheit, auch wenn sich äusserlich nichts ändert.'],
  merk:['Meine Haltung ist mein Kompass.','Vertrauen öffnet Türen, die Angst verschliesst.','Ich wähle meinen Blick.','Vertrauen ist der mutigere Weg.'],
  br:'Im Kapitel «Vertrauen statt Kontrolle» arbeiten wir gemeinsam daran, wie du von Angst zu Vertrauen wechselst, auch wenn die Umstände gleich bleiben.'},
 {t:'Der Wendepunkt',
  imp:['Schau auf einen schweren Moment in deinem Leben zurück: Was ist daraus Gutes entstanden?','Schreib dir einen Satz auf, den du deinem jüngeren Ich in einer schweren Zeit sagen würdest.','Frag dich: Was hat mir mein Körper in letzter Zeit sagen wollen?','Erlaube dir heute, nicht zu wissen, wie es weitergeht. Ein Schritt genügt.'],
  warum:['Manchmal ist der Moment, in dem nichts mehr geht, der Anfang von etwas Neuem. Krisen zwingen uns, hinzuschauen.','Das Gehirn kann schwere Erfahrungen neu einordnen, wenn wir darin auch das entdecken, was gewachsen ist.','Wer seine Geschichte versteht, kann sie weiterschreiben, statt von ihr bestimmt zu werden.'],
  nutzen:['Du siehst in deinem schweren Weg auch die Kraft, die du dabei gewonnen hast.','Du kannst Vergangenes anerkennen, ohne darin stecken zu bleiben.','Du gehst mit mehr Klarheit und Mitgefühl für dich weiter.'],
  merk:['Hinfallen, aufstehen, Krone richten, weiterlaufen.','Mein schwerster Moment war auch ein Anfang.','Was mich gebremst hat, hat mich auch geweckt.','Ich darf neu beginnen, jeden Tag.'],
  br:'Im Kapitel «Der Wendepunkt» schauen wir gemeinsam auf deine Geschichte und entdecken, wie aus einem Zusammenbruch ein Durchbruch werden kann.'},
 {t:'Loslassen und wachsen',
  imp:['Was kontrollierst du gerade, obwohl es auch ohne dich gehen würde? Gib heute eine Kleinigkeit davon ab.','Schreib auf, was du diese Woche nicht mehr tragen willst, und streich es symbolisch durch.','Delegiere heute eine Aufgabe und widerstehe dem Drang, sie zu kontrollieren.','Atme tief ein, halte kurz an, und lass beim Ausatmen bewusst die Schultern sinken.'],
  warum:['Grosse Schritte kommen oft erst, wenn wir aufhören, alles festzuhalten. Kontrolle kostet enorm viel Energie.','Loslassen schafft Platz. Das Gehirn kann Neues nur aufnehmen, wenn nicht jeder Raum besetzt ist.','Wer alles im Griff haben will, hat die Hände nie frei für Neues.'],
  nutzen:['Du gewinnst Zeit und Kraft für das, was dir wirklich wichtig ist.','Andere bekommen die Chance, Verantwortung zu übernehmen und zu wachsen.','Du spürst, wie leicht es sich anfühlt, nicht alles allein tragen zu müssen.'],
  merk:['Loslassen macht die Hände frei.','Ich darf abgeben, ohne mich schuldig zu fühlen.','Nicht festhalten, sondern vertrauen.','Platz für Neues entsteht, wenn ich Altes gehen lasse.'],
  br:'Im Kapitel «Loslassen und wachsen» üben wir gemeinsam, Verantwortung abzugeben, ohne dich schuldig zu fühlen.'},
 {t:'Die Kraft deiner Überzeugungen',
  imp:['Schreib einen Satz auf, der dich bremst, und daneben einen, der dich stärkt. Lies den starken Satz heute dreimal.','Frag dich bei einer Sorge: Ist das eine Tatsache oder eine Befürchtung?','Vervollständige: «Ich traue mir zu…» und schreib mindestens drei Enden auf.','Wenn heute der Gedanke «Das schaffe ich nicht» kommt, antworte: «Noch nicht, aber ich lerne.»'],
  warum:['Was du über dich glaubst, prägt, was du dir zutraust. Das Gehirn sucht Beweise für das, was du ohnehin denkst.','Sorgen fühlen sich wie Tatsachen an, sind aber oft Geschichten, die der Kopf zur Sicherheit erzählt.','Ein neuer Glaubenssatz wirkt wie ein neuer Pfad: Mit jeder Wiederholung wird er breiter.'],
  nutzen:['Du traust dir wieder mehr zu und gehst mutiger auf Neues zu.','Sorgen verlieren an Macht, weil du sie von Tatsachen unterscheiden kannst.','Deine innere Stimme wird zu einer Verbündeten.'],
  merk:['Ich glaube an meinen nächsten Schritt.','Was ich über mich denke, darf freundlich sein.','Noch nicht ist nicht nie.','Meine Gedanken sind Möglichkeiten, keine Urteile.'],
  br:'Im Kapitel «Die Kraft deiner Überzeugungen» finden wir gemeinsam die Sätze, die dich bremsen, und ersetzen sie durch solche, die dich tragen.'},
 {t:'Getragen werden, andere tragen',
  imp:['Überlege, wen du auf deinem Weg mitnehmen möchtest, und lade diese Person zu einem Spaziergang ein.','Sag heute einem Menschen, wofür du ihm dankbar bist.','Frag dich: In welcher Gemeinschaft fühle ich mich wirklich wohl? Wie kann ich dort öfter sein?','Teile heute mit jemandem eine kleine Sorge, statt sie allein zu tragen.'],
  warum:['Niemand wächst allein. Gemeinschaft beruhigt das Nervensystem und macht mutig.','Geteilte Last ist halbe Last. Das gilt auch für das Gehirn: Verbindung senkt Stress spürbar.','Wer getragen wird, kann auch andere tragen, ohne sich selbst zu verlieren.'],
  nutzen:['Du fühlst dich weniger allein und hast Menschen an deiner Seite, die dich stärken.','Deine Beziehungen werden tiefer und ehrlicher.','Du erlebst, wie viel leichter der Weg in guter Gesellschaft wird.'],
  merk:['Gemeinsam ist der Weg leichter.','Niemand wächst allein.','Ich darf mich zeigen, wie ich bin.','Getragen werden und tragen, beides gehört zum Leben.'],
  br:'Im Kapitel «Getragen werden, andere tragen» bauen wir gemeinsam ein Umfeld auf, das dich stärkt und in dem du auch andere stärken kannst.'}
];
// Zuordnung von Antworten zu Kapiteln (Index 0–12)
const COST={'Arbeitsmenge':[6,10,1],'Keine Pausen':[6,7],'Unterbrechungen':[7,1],'Schlaf':[6,7],'Sorgen':[11,7,0],'Termine':[1,10],'Konflikte':[4,8],'Anderes':[0,5]};
const SIG={'Ich schlafe schlechter':[6,7],'Ich lasse Pausen ausfallen':[6],'Ich ziehe mich zurück':[12,2],'Mein Humor ist leiser geworden':[5,1],'Kleinigkeiten reizen mich':[4,7],'Ich sage Treffen ab':[12],'Mein Körper meldet sich (Kopf, Nacken, Magen)':[7,9],'Ich kann schlecht abschalten':[7,10]};
const KEY=[[/freude|fröhlich|lachen|spass|lust/i,[1,5]],[/ruhe|ruhig|gelassen|stille|frieden/i,[7]],[/energie|kraft|müde|erschöpf|ausgelaugt|leer/i,[6]],[/nein|grenze|abgrenz/i,[3,10]],[/selbstwert|vertrau|zutrau|mut|selbstbewusst/i,[11,2]],[/familie|kinder|partner|freund|zeit für/i,[12,2]],[/arbeit|job|chef|team|beruf/i,[0,8]],[/schlaf|schlafen/i,[6,7]],[/angst|sorge|unsicher/i,[11,7]],[/leicht|loslassen|abgeben|kontrolle/i,[10]],[/klar|ziel|weiss nicht|orientierung|richtung/i,[1]],[/stark|stärke|kraftquelle/i,[5]],[/neu|anfang|zurück|wieder/i,[9,0]],[/hart|streng|kritisch|versag|nicht gut genug|langsam|dumm|faul/i,[11,3]],[/allein|einsam/i,[12,2]]];
// Führung: Impulse je Thema
const LEAD={
 'Keine Pausen':{imp:['Mach in der nächsten Sitzung selbst sichtbar Pause. Was die Führung vorlebt, wird erlaubt.','Frag im Team: «Welche Pause würdest du nehmen, wenn niemand schaut?» und mach sie möglich.','Plane eine Woche lang fixe Pausenzeiten in den Dienstplan ein und frag danach, was sich verändert hat.'],merk:['Pausen sind Führungsaufgabe.','Wer Pausen schützt, schützt Menschen.','Erholte Teams sind starke Teams.'],why:'Ohne Pausen bleibt das Nervensystem im Alarm. Fehler, Gereiztheit und Krankheitstage steigen still an.'},
 'Arbeitsmenge':{imp:['Lass das Team eine Liste machen: Was könnten wir einen Monat lang weglassen, ohne dass jemand es merkt?','Frag in Einzelgesprächen: «Was davon ist zu viel?» und höre zu, ohne sofort Lösungen zu liefern.','Entscheide diese Woche bewusst eine Sache, die das Team nicht mehr machen muss, und sag es laut.'],merk:['Prioritäten setzen ist Fürsorge.','Weniger, aber gut gemacht.','Halten statt ersetzen.'],why:'Dauerhafte Überlastung zeigt sich zuerst in Müdigkeit und Rückzug, lange bevor jemand kündigt oder ausfällt.'},
 'Unterbrechungen':{imp:['Vereinbart im Team eine stille Stunde pro Tag ohne Anfragen.','Frag: «Welche Unterbrechung könnten wir bündeln?» und probiert es eine Woche aus.','Lebe selbst vor, Anfragen zu sammeln, statt jede sofort zu stellen.'],merk:['Konzentration ist ein Geschenk, das wir uns gegenseitig machen.','Ruhe im Team beginnt bei der Führung.','Weniger Unterbrechung, mehr Wirkung.'],why:'Jede Unterbrechung kostet das Gehirn Zeit, um wieder in die Aufgabe zu finden. Viele kleine Störungen erschöpfen still.'},
 'Konflikte':{imp:['Sprich eine spürbare Spannung offen, aber ohne Schuldfrage an: «Ich merke, da ist etwas. Was braucht es, damit wir gut weiterarbeiten?»','Lade die Beteiligten einzeln zu einem kurzen Gespräch ein und frag zuerst nach ihrer Sicht.','Vereinbart eine Regel: Schwieriges wird innerhalb von 48 Stunden angesprochen.'],merk:['Früh gesprochen ist halb gelöst.','Spannung zeigt, wo etwas wichtig ist.','Klar in der Sache, warm im Ton.'],why:'Unausgesprochene Konflikte kosten mehr Energie als jede offene Auseinandersetzung, bei allen Beteiligten.'},
 'Termine':{imp:['Kürze diese Woche jede Sitzung um zehn Minuten und schenke die Zeit zurück.','Frag bei jedem wiederkehrenden Termin: «Braucht es den noch?»','Starte die nächste Sitzung mit der Frage, welcher Punkt heute wirklich zählt.'],merk:['Weniger Sitzungen, mehr Wirkung.','Zeit ist die wertvollste Ressource im Team.','Gute Führung schützt Zeit.'],why:'Eine volle Agenda lässt keinen Raum für Erholung und Nachdenken. Das Team arbeitet nur noch ab.'},
 'Sorgen':{imp:['Frag in der nächsten Sitzung: «Was beschäftigt euch gerade, auch ausserhalb der Arbeit?» und gib Raum.','Teile selbst eine kleine Unsicherheit. Das macht es anderen leichter, offen zu sein.','Sorge für Klarheit: Was ist entschieden, was noch offen? Unsicherheit kostet Kraft.'],merk:['Wer gesehen wird, bleibt.','Offenheit beginnt oben.','Sicherheit entsteht durch ehrliche Worte.'],why:'Unsicherheit hält das Gehirn im Alarmmodus. Klare, ehrliche Kommunikation gibt dem Team Sicherheit zurück.'}
};
LEAD['Schlaf']=LEAD['Keine Pausen'];LEAD['Anderes']=LEAD['Sorgen'];
const HW=[6,7,9,10,2,12,11,5]; // sanfte Kapitel für den Heimweg

// Auswahl ohne direkte Wiederholung
const rot=(key,arr)=>{let last=-1;try{last=+(localStorage.getItem('kk2:rot:'+key)??-1)}catch(e){}let i=Math.floor(Math.random()*arr.length);if(arr.length>1&&i===last)i=(i+1)%arr.length;try{localStorage.setItem('kk2:rot:'+key,i)}catch(e){}return arr[i]};
function pickChapter(cands,seedKey){const list=[...new Set(cands)].filter(x=>x!=null);if(!list.length)return null;return rot('ch:'+seedKey,list)}
function fromText(t){const out=[];(t||'').split(/[.,;\n]/).forEach(s=>KEY.forEach(([re,ch])=>{if(re.test(s))out.push(...ch)}));return out}
function forChapter(i,tag){const c=C[i];return {n:i+1,ch:c.t,imp:rot(tag+'i'+i,c.imp),warum:rot(tag+'w'+i,c.warum),nutzen:rot(tag+'n'+i,c.nutzen),merk:rot(tag+'m'+i,c.merk),br:c.br}}
// Hauptfunktion: liefert persönliche Texte für ein Level anhand der gespeicherten Antworten
KK.personal=function(id,get){
 let cands=[];const g=(k,d)=>get(k,d);
 if(id==='ankommen'){const s=g('start',null);if(!s)return null;(s.c||[]).forEach(c=>cands.push(...(COST[c]||[])));cands.push(...fromText(s.w));if(s.v<=3)cands.push(6,9)}
 else if(id==='weg'){cands=[7,0]}
 else if(id==='wahrnehmen'){const l=g('log',[]);const t=l[l.length-1];if(!t)return null;cands.push(...fromText(t.minus),...fromText(t.plus));if(t.v<=4)cands.push(6,7);else if(t.v>=7)cands.push(5,1);if(!cands.length)cands=[6]}
 else if(id==='verstehen'){const s=g('signals',[]);if(!s.length)return null;s.forEach(x=>cands.push(...(SIG[x]||[])));cands.push(...fromText(g('firstSignal','')))}
 else if(id==='handeln'){const k=g('kind',[]);if(!k.length)return null;cands=[11,3]}
 else if(id==='verbinden'){const p=g('people',[]);if(!p.length)return null;cands=[12,2]}
 else if(id==='verankern'){const s=g('start',null),n=g('now',null);if(!n)return null;cands=s&&n.v>s.v?[9,5,12]:[0,6,9];cands.push(...fromText(n.p))}
 else if(/^h\d$/.test(id)){const h1=g('hw1',[]);const t=h1[h1.length-1];if(id==='h1'&&t){cands.push(...fromText(t.k),...fromText(t.f));if(t.e<t.m)cands.push(6,7)}if(id==='h2'){const st=g('hw2',{});cands.push(...fromText(st.s),7,6)}if(id==='h3'){cands.push(0,8,11)}if(id==='h4'){const r=g('hw4',[]);if(!r.length)return null;cands.push(5,9,12)}cands=cands.filter(x=>HW.includes(x));if(!cands.length)cands=[6,7];}
 else if(id==='checkin'){const l=g('team',[]);const t=l[l.length-1];if(!t)return null;cands.push(...(COST[t.c]||[6]))}
 else if(id==='kapitel'){return Object.assign(forChapter(g('kapSel',0),'kap'),{own:true})}
 else if(id==='wochen'){return forChapter(Math.min(12,g('wochSel',0)),'woch')}
 else if(['barometer','gespraech','teamimpuls'].includes(id)){const th=id==='gespraech'?g('talkTheme','Keine Pausen'):(KK.BARO.cost[0][0]);const L=LEAD[th]||LEAD['Keine Pausen'];return {lead:true,ch:th,imp:rot('L'+id+th,L.imp),merk:rot('LM'+id+th,L.merk),warum:L.why,nutzen:null,br:null}}
 const ch=pickChapter(cands.length?cands:[0],id);if(ch==null)return null;return forChapter(ch,id);
};
KK.CHAPTERS=C;
})();
