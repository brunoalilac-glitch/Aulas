
/* ================= TOOLKIT data (Dec 2026) =================
   Verbs: base|past|participle|pt|category|-ed sound (t, d, id; empty = irregular)|past sentence|perfect sentence|note
   *word* marks the verb form inside a sentence. */
const KV_CATS = [
  ["day", "Everyday life", "Dia a dia"],
  ["move", "Moving around", "Movimento"],
  ["talk", "Talking", "Comunicação"],
  ["mind", "Mind & feelings", "Mente e sentimentos"],
  ["work", "Work, school & money", "Trabalho, escola e dinheiro"],
  ["sense", "Senses", "Sentidos"],
  ["things", "People & things", "Pessoas e coisas"],
];
const KV_RAW = `be|was / were|been|ser, estar|day||I *was* at home yesterday, and my parents *were* at work.|Have you ever *been* to Salvador?|was com I, he, she, it · were com you, we, they
get|got|gotten|conseguir, receber, ficar|day||I *got* a message from my mom this morning.|Have you *gotten* my email yet?|No inglês britânico o particípio é got.
go|went|gone|ir|day||We *went* to the beach on Sunday.|She has *gone* to work.|gone soa "gón"
have|had|had|ter|day||I *had* a big breakfast today.|We have *had* this car for ten years.|
make|made|made|fazer, preparar|day||My dad *made* pizza last night.|I've *made* a lot of new friends here.|
do|did|done|fazer|day||I *did* my homework after dinner.|Have you *done* the dishes?|done soa "dân"
take|took|taken|pegar, levar|day||I *took* the bus to school.|Who has *taken* my phone?|
eat|ate|eaten|comer|day||We *ate* sushi on Friday.|Have you ever *eaten* a whole pizza?|ate soa "êit"
drink|drank|drunk|beber|day||She *drank* two cups of coffee.|I have never *drunk* coconut water.|
sleep|slept|slept|dormir|day||I *slept* for nine hours.|The baby has *slept* all afternoon.|
wake|woke|woken|acordar|day||I *woke* up at six today.|Has she *woken* up yet?|
wear|wore|worn|vestir, usar (roupa)|day||She *wore* a red dress to the party.|I've never *worn* a suit.|
wash|washed|washed|lavar|day|t|He *washed* the car on Saturday.|I've already *washed* my hands.|
cook|cooked|cooked|cozinhar|day|t|My grandma *cooked* rice and beans.|Have you ever *cooked* for your friends?|
clean|cleaned|cleaned|limpar|day|d|We *cleaned* the house together.|They haven't *cleaned* the kitchen.|
watch|watched|watched|assistir|day|t|We *watched* a movie last night.|I've *watched* this series twice.|
play|played|played|jogar, tocar, brincar|day|d|The kids *played* in the park.|Have you *played* this game before?|
work|worked|worked|trabalhar|day|t|I *worked* from home yesterday.|She has *worked* here since 2020.|
live|lived|lived|morar, viver|day|d|They *lived* in Recife for five years.|I've *lived* here all my life.|
use|used|used|usar|day|d|I *used* my phone to pay.|Have you *used* this app?|
start|started|started|começar|day|id|The class *started* at nine.|It has *started* to rain.|
finish|finished|finished|terminar|day|t|I *finished* the book last week.|Have you *finished* your coffee?|
wait|waited|waited|esperar|day|id|We *waited* for the bus for an hour.|I've *waited* all day for this.|
come|came|come|vir|move||My cousins *came* to visit us.|Spring has *come* early this year.|
run|ran|run|correr|move||He *ran* five kilometers this morning.|I've never *run* a marathon.|
walk|walked|walked|caminhar, andar|move|t|We *walked* along the beach.|Have you *walked* the dog today?|O L não soa: "uók", "uókt"
drive|drove|driven|dirigir|move||She *drove* to work in the rain.|I have never *driven* a truck.|
ride|rode|ridden|andar de (bike, cavalo)|move||I *rode* my bike to work.|Have you ever *ridden* a horse?|
fly|flew|flown|voar|move||We *flew* to Lisbon in July.|She has *flown* all over the world.|
swim|swam|swum|nadar|move||The kids *swam* in the river.|I haven't *swum* in years.|
fall|fell|fallen|cair|move||He *fell* off his bike.|The price has *fallen* a lot.|
leave|left|left|sair, deixar|move||I *left* home at seven.|Oh no, I've *left* my keys in the car.|
arrive|arrived|arrived|chegar|move|d|We *arrived* late to the party.|Has the package *arrived*?|
travel|traveled|traveled|viajar|move|d|They *traveled* around Europe by train.|Have you ever *traveled* alone?|No inglês britânico: travelled
move|moved|moved|mudar(-se), mover|move|d|My family *moved* to Curitiba in 2019.|We've just *moved* to a new apartment.|
stop|stopped|stopped|parar|move|t|The car *stopped* at the red light.|It has *stopped* raining.|
climb|climbed|climbed|escalar, subir|move|d|We *climbed* the mountain in four hours.|Have you ever *climbed* a tree?|O B não soa: "cláimd"
turn|turned|turned|virar|move|d|She *turned* left at the corner.|The leaves have *turned* yellow.|
sit|sat|sat|sentar|move||She *sat* next to me in class.|I've *sat* here all morning.|
stand|stood|stood|ficar de pé|move||We *stood* in line for an hour.|This house has *stood* here for a hundred years.|
say|said|said|dizer|talk||She *said* hello to everyone.|I've already *said* sorry.|said soa "séd"
tell|told|told|contar, dizer (a alguém)|talk||He *told* me a funny story.|Have you *told* your parents?|
speak|spoke|spoken|falar|talk||I *spoke* English at the meeting.|Have you ever *spoken* to a famous person?|
talk|talked|talked|conversar|talk|t|We *talked* for hours on the phone.|I haven't *talked* to her this week.|O L não soa: "tók", "tókt"
ask|asked|asked|perguntar, pedir|talk|t|The student *asked* a great question.|Have you *asked* for help?|
answer|answered|answered|responder|talk|d|Nobody *answered* the phone.|She hasn't *answered* my message.|O W não soa: "én-sâr"
call|called|called|ligar, chamar|talk|d|I *called* my sister last night.|Has anyone *called* you today?|
write|wrote|written|escrever|talk||She *wrote* a letter to her grandma.|I've *written* three songs this year.|
read|read|read|ler|talk||I *read* the news this morning.|Have you *read* this book?|Escreve igual, mas no passado soa "réd"
explain|explained|explained|explicar|talk|d|The teacher *explained* the rule again.|Have I *explained* it well?|
sing|sang|sung|cantar|talk||We *sang* happy birthday to Ana.|I've never *sung* on stage.|
laugh|laughed|laughed|rir|talk|t|Everybody *laughed* at his joke.|I haven't *laughed* like this in years.|
agree|agreed|agreed|concordar|talk|d|We all *agreed* on the plan.|Have they *agreed* to the price?|
think|thought|thought|pensar, achar|mind||I *thought* the movie was great.|Have you *thought* about it?|thought soa "thót"
know|knew|known|saber, conhecer|mind||I *knew* the answer!|We have *known* each other since school.|O K não soa: "nôu", "niú"
understand|understood|understood|entender|mind||I *understood* everything he said.|Have you *understood* the question?|
forget|forgot|forgotten|esquecer|mind||I *forgot* my umbrella at home.|Oh no, I've *forgotten* her name.|
remember|remembered|remembered|lembrar|mind|d|She *remembered* my birthday.|Have you *remembered* to buy milk?|
feel|felt|felt|sentir|mind||I *felt* tired after the trip.|I've never *felt* so happy.|
love|loved|loved|amar, adorar|mind|d|I *loved* the food in Bahia.|She has always *loved* music.|
like|liked|liked|gostar|mind|t|We *liked* the new teacher.|I've always *liked* rainy days.|
hate|hated|hated|odiar|mind|id|I *hated* math at school.|He has always *hated* waking up early.|
want|wanted|wanted|querer|mind|id|I *wanted* to go home.|I've always *wanted* to visit Japan.|
need|needed|needed|precisar|mind|id|We *needed* more time.|Have you ever *needed* a doctor on a trip?|
hope|hoped|hoped|esperar (ter esperança)|mind|t|We *hoped* for good weather.|She has always *hoped* to be a singer.|
decide|decided|decided|decidir|mind|id|They *decided* to stay home.|Have you *decided* yet?|
believe|believed|believed|acreditar|mind|d|Nobody *believed* his story.|I've always *believed* in you.|
mean|meant|meant|significar, querer dizer|mind||Sorry, I *meant* Tuesday, not Thursday.|This trip has *meant* a lot to me.|meant soa "mént"
choose|chose|chosen|escolher|mind||She *chose* the blue one.|Have you *chosen* a name for the baby?|
learn|learned|learned|aprender|mind|d|I *learned* to swim when I was six.|What have you *learned* today?|No inglês britânico também: learnt
worry|worried|worried|preocupar-se|mind|d|My mom *worried* about me all night.|I've never *worried* about money.|
enjoy|enjoyed|enjoyed|curtir, aproveitar|mind|d|We *enjoyed* the concert a lot.|Have you *enjoyed* your stay?|
dream|dreamed|dreamed|sonhar|mind|d|I *dreamed* about you last night.|She has always *dreamed* of flying.|No inglês britânico também: dreamt
study|studied|studied|estudar|work|d|I *studied* all weekend for the test.|She has *studied* English for two years.|
teach|taught|taught|ensinar|work||My mom *taught* me to cook.|He has *taught* at this school since 2015.|taught soa "tót"
begin|began|begun|começar|work||The meeting *began* at ten.|The movie has already *begun*.|
build|built|built|construir|work||They *built* a new hospital.|We've *built* a great team.|
send|sent|sent|enviar|work||I *sent* you the file yesterday.|Have you *sent* the email?|
pay|paid|paid|pagar|work||I *paid* for dinner.|Have you *paid* the bill?|
spend|spent|spent|gastar, passar (tempo)|work||We *spent* the weekend at the beach.|I've *spent* all my money!|
sell|sold|sold|vender|work||He *sold* his old car.|They have *sold* all the tickets.|
buy|bought|bought|comprar|work||I *bought* new shoes on Saturday.|Have you *bought* the tickets?|bought soa "bót"
win|won|won|ganhar (competição)|work||Our team *won* the final.|She has *won* three gold medals.|won soa "uân"
lose|lost|lost|perder|work||I *lost* my wallet on the bus.|Have you ever *lost* your phone?|
meet|met|met|conhecer, encontrar|work||I *met* my best friend at school.|Have you *met* my brother?|
help|helped|helped|ajudar|work|t|My friend *helped* me move.|You've *helped* me a lot.|
try|tried|tried|tentar, experimentar|work|d|I *tried* sushi for the first time.|Have you ever *tried* surfing?|
plan|planned|planned|planejar|work|d|We *planned* the trip together.|Have you *planned* your vacation?|
open|opened|opened|abrir|work|d|She *opened* the window.|The new café has just *opened*.|
close|closed|closed|fechar|work|d|The store *closed* at ten.|Have you *closed* the door?|
break|broke|broken|quebrar|work||I *broke* my phone screen.|Someone has *broken* the window.|
fix|fixed|fixed|consertar|work|t|My dad *fixed* the shower.|Have you *fixed* the bike yet?|
cut|cut|cut|cortar|work||I *cut* my finger in the kitchen.|Have you *cut* your hair?|
lend|lent|lent|emprestar (para alguém)|work||She *lent* me her car.|I've *lent* him money before.|
borrow|borrowed|borrowed|pegar emprestado|work|d|I *borrowed* a book from the library.|Have you ever *borrowed* money?|
cost|cost|cost|custar|work||The tickets *cost* fifty dollars.|This trip has *cost* a lot.|
see|saw|seen|ver|sense||I *saw* a great movie last night.|Have you *seen* my keys?|
hear|heard|heard|ouvir|sense||I *heard* a strange noise.|Have you *heard* the news?|heard soa "hârd"
look|looked|looked|olhar|sense|t|She *looked* at the sky.|I've *looked* everywhere for my keys.|
listen|listened|listened|escutar|sense|d|I *listened* to a podcast on the bus.|Have you *listened* to their new album?|O T não soa: "lí-sen"
smell|smelled|smelled|cheirar, ter cheiro|sense|d|The kitchen *smelled* amazing.|Have you ever *smelled* fresh bread in the morning?|No inglês britânico também: smelt
taste|tasted|tasted|provar, ter gosto|sense|id|The soup *tasted* great.|Have you *tasted* this cake?|
touch|touched|touched|tocar (em)|sense|t|The baby *touched* my face.|Her words have *touched* many people.|
find|found|found|encontrar|sense||I *found* a great restaurant near here.|Have you *found* your keys?|
show|showed|shown|mostrar|sense||She *showed* me her photos.|Has he *shown* you the new house?|
hide|hid|hidden|esconder|sense||The cat *hid* under the bed.|Where have you *hidden* the chocolate?|
give|gave|given|dar|things||My friends *gave* me a cake.|Have you *given* her the present?|
bring|brought|brought|trazer|things||He *brought* drinks to the party.|Have you *brought* your passport?|brought soa "brót"
keep|kept|kept|manter, guardar|things||She *kept* all his letters.|I've *kept* this secret for years.|
put|put|put|colocar|things||I *put* the keys on the table.|Where have you *put* my glasses?|
hold|held|held|segurar|things||He *held* the baby for the first time.|She has *held* the world record since 2016.|
carry|carried|carried|carregar|things|d|I *carried* the boxes upstairs.|I've *carried* this bag all day.|
throw|threw|thrown|jogar, arremessar|things||He *threw* the ball to me.|Have you *thrown* away the old newspapers?|
catch|caught|caught|pegar (no ar), apanhar|things||I *caught* the last bus home.|I think I've *caught* a cold.|caught soa "kót"
steal|stole|stolen|roubar|things||Someone *stole* my bike.|Has anyone ever *stolen* your phone?|
let|let|let|deixar (permitir)|things||My parents *let* me stay out late.|They haven't *let* us in yet.|
become|became|become|tornar-se|things||She *became* a doctor in 2020.|He has *become* very famous.|
grow|grew|grown|crescer, cultivar|things||I *grew* up in Belém.|You've *grown* so much!|
draw|drew|drawn|desenhar|things||She *drew* a map for me.|Have you ever *drawn* a portrait?|
hit|hit|hit|bater, atingir|things||The ball *hit* the window.|The storm has *hit* the coast.|
hurt|hurt|hurt|machucar, doer|things||I *hurt* my knee playing soccer.|Have you *hurt* yourself?|
shut|shut|shut|fechar|things||He *shut* the door quietly.|They have *shut* the old factory.|
forgive|forgave|forgiven|perdoar|things||She *forgave* him in the end.|Have you *forgiven* me?|`;
const KVERBS = KV_RAW.trim().split("\n").map(l => { const [b, p, pp, pt, cat, ed, s1, s2, note] = l.split("|"); return { b, p, pp, pt, cat, ed, s1, s2, note: note || "", reg: !!ed }; });

/* irregular patterns, worked out from the forms */
function kvPattern(v) {
  if (v.reg) return null;
  const p = v.p.split(" / ")[0];
  if (/ought$|aught$/.test(p)) return "ought";
  if (v.b === p && p === v.pp) return "aaa";
  if (p === v.pp) return "abb";
  if (v.b === v.pp) return "aba";
  return "abc";
}
const KV_PATTERNS = {
  aaa: ["All the same", "As três formas são iguais.", "cut · cut · cut"],
  abb: ["Same past and participle", "Passado e particípio são iguais. Decorou um, decorou os dois.", "buy · bought · bought"],
  ought: ["The -ought family", "Passado e particípio iguais, e todos rimam: soam \"ót\".", "think · thought · thought"],
  aba: ["Back to the start", "O particípio volta a ser igual à forma base.", "come · came · come"],
  abc: ["All different", "Três formas diferentes. Muitos particípios terminam em -n ou -en.", "speak · spoke · spoken"],
};
/* -ed: spelling rule and sound */
function kvSpell(v) {
  if (!v.reg) return null;
  const b = v.b, p = v.p;
  if (p === b + "d") return ["+ d", "Termina em E? Só acrescenta D.", b.length];
  if (/ied$/.test(p) && /y$/.test(b)) return ["y → ied", "Consoante + Y: o Y vira I e entra -ED.", b.length - 1];
  if (p.length === b.length + 3 && p[b.length] === b[b.length - 1]) return ["double + ed", "Consoante, vogal, consoante numa sílaba forte: a última letra dobra.", b.length];
  return ["+ ed", "A regra geral: acrescenta -ED.", b.length];
}
const KV_SOUND = {
  t: ["/t/", "O -ed soa como T.", "worked = uórkt", "Depois de sons surdos: p, k, f, s, sh, ch."],
  d: ["/d/", "O -ed soa como D.", "played = plêid", "Depois de vogais e sons vozeados: b, g, l, m, n, r, v, z."],
  id: ["/ɪd/", "O -ed vira uma sílaba nova: \"id\".", "wanted = uón-tid", "Só depois de T e D."],
};

/* ---------- questions in motion ----------
   A state is a list of tokens "key:text". A leading + glues the token to the one before (no space).
   Keys that appear in two states are the same word, so it moves. "merge" says which word a leaving token flies into. */
const KQ_ROLE = { s: "subject", v: "verb", a: "auxiliary", b: "to be", m: "modal", x: "ending", n: "not", w: "question word" };
const KQ = [
  { id: "be", t: "Verb to be", pt: "is · are · am",
    ex: [["She", "she", "is", "a teacher"], ["They", "they", "are", "from Chile"], ["It", "it", "is", "cold today"]],
    make([S, s, be, r]) { const up = be[0].toUpperCase() + be.slice(1); return {
      aff: `s:${S} b:${be} r:${r} p:.`, q: `b:${up} s:${s} r:${r} p:?`, neg: `s:${S} b:${be} +n:n't r:${r} p:.`,
      short: `Yes, ${s} ${be}. · No, ${s} ${be}n't.` }; },
    cap: { q: "Com o verbo to be, ele mesmo pula pra frente do sujeito. Não precisa de mais nada.", neg: "Na negativa, o NOT entra depois do to be: is not = isn't." } },
  { id: "do", t: "Do · don't", pt: "I · you · we · they",
    ex: [["They", "they", "play", "soccer"], ["You", "you", "like", "coffee"], ["We", "we", "live", "near here"]],
    make([S, s, v, r]) { return {
      aff: `s:${S} v:${v} r:${r} p:.`, q: `a:Do s:${s} v:${v} r:${r} p:?`, neg: `s:${S} a:do +n:n't v:${v} r:${r} p:.`,
      short: `Yes, ${s} do. · No, ${s} don't.` }; },
    cap: { q: "Sem verbo to be, quem faz a pergunta é o DO. Ele entra na frente e o resto não muda.", neg: "Na negativa, o DON'T (do not) entra antes do verbo." } },
  { id: "does", t: "Does · doesn't", pt: "he · she · it",
    ex: [["He", "he", "play", "s", "play", "soccer"], ["She", "she", "watch", "es", "watch", "TV at night"], ["She", "she", "stud", "ies", "study", "every day"]],
    make([S, s, v, x, base, r]) { return {
      aff: `s:${S} v:${v} +x:${x} r:${r} p:.`, q: `a:Does s:${s} v:${base} r:${r} p:?`, neg: `s:${S} a:does +n:n't v:${base} r:${r} p:.`,
      merge: { x: "a" }, short: `Yes, ${s} does. · No, ${s} doesn't.` }; },
    cap: { q: "Com he, she e it entra o DOES. Repare: o S sai do verbo e vai morar no DOES. O verbo fica na forma base.", neg: "DOESN'T entra antes do verbo e leva o S embora. Um S só basta." } },
  { id: "did", t: "Did · didn't", pt: "past simple",
    ex: [["She", "she", "work", "ed", "work", "yesterday"], ["They", "they", "watch", "ed", "watch", "a movie"], ["We", "we", "went", "", "go", "to the beach"]],
    make([S, s, v, x, base, r]) { const aff = x ? `s:${S} v:${v} +x:${x} r:${r} p:.` : `s:${S} v:${v} r:${r} p:.`; return {
      aff, q: `a:Did s:${s} v:${base} r:${r} p:?`, neg: `s:${S} a:did +n:n't v:${base} r:${r} p:.`,
      merge: x ? { x: "a" } : {}, short: `Yes, ${s} did. · No, ${s} didn't.` }; },
    cap: { q: "No passado entra o DID. Ele já carrega o passado, então o verbo volta pra forma base: worked vira work, went vira go.", neg: "DIDN'T entra antes do verbo e o passado sai do verbo. O verbo volta pra forma base." } },
  { id: "can", t: "Can · can't", pt: "modal verbs",
    ex: [["You", "you", "swim"], ["She", "she", "drive"], ["They", "they", "come tonight"]],
    make([S, s, v]) { return {
      aff: `s:${S} m:can v:${v} p:.`, q: `m:Can s:${s} v:${v} p:?`, neg: `s:${S} m:can +n:'t v:${v} p:.`,
      short: `Yes, ${s} can. · No, ${s} can't.` }; },
    cap: { q: "CAN funciona como o to be: ele mesmo vai pra frente.", neg: "CAN + NOT = can't (ou cannot, tudo junto)." } },
  { id: "ing", t: "Present continuous", pt: "be + -ing",
    ex: [["They", "they", "are", "watching TV"], ["She", "she", "is", "cooking dinner"], ["It", "it", "is", "raining"]],
    make([S, s, be, r]) { const up = be[0].toUpperCase() + be.slice(1); return {
      aff: `s:${S} b:${be} v:${r} p:.`, q: `b:${up} s:${s} v:${r} p:?`, neg: `s:${S} b:${be} +n:n't v:${r} p:.`,
      short: `Yes, ${s} ${be}. · No, ${s} ${be}n't.` }; },
    cap: { q: "Quem vai pra frente é o to be. O verbo com -ing fica onde está.", neg: "O NOT entra depois do to be: are not = aren't." } },
  { id: "was", t: "Was · were", pt: "to be in the past",
    ex: [["It", "it", "was", "cold"], ["They", "they", "were", "at home"], ["She", "she", "was", "tired"]],
    make([S, s, be, r]) { const up = be[0].toUpperCase() + be.slice(1); return {
      aff: `s:${S} b:${be} r:${r} p:.`, q: `b:${up} s:${s} r:${r} p:?`, neg: `s:${S} b:${be} +n:n't r:${r} p:.`,
      short: `Yes, ${s} ${be}. · No, ${s} ${be}n't.` }; },
    cap: { q: "WAS e WERE também pulam pra frente, igualzinho ao is e ao are.", neg: "was not = wasn't · were not = weren't." } },
  { id: "will", t: "Will · won't", pt: "future",
    ex: [["She", "she", "travel next year"], ["They", "they", "call you"], ["It", "it", "rain tomorrow"]],
    make([S, s, v]) { return {
      aff: `s:${S} m:will v:${v} p:.`, q: `m:Will s:${s} v:${v} p:?`, neg: `s:${S} m:wo +n:n't v:${v} p:.`,
      short: `Yes, ${s} will. · No, ${s} won't.` }; },
    cap: { q: "WILL vai pra frente e o verbo continua na forma base.", neg: "WILL + NOT vira WON'T. Essa é diferente, vale decorar." } },
  { id: "have", t: "Have · has", pt: "present perfect",
    ex: [["You", "you", "have", "seen this movie"], ["She", "she", "has", "been to Peru"], ["They", "they", "have", "finished"]],
    make([S, s, h, r]) { const up = h[0].toUpperCase() + h.slice(1); return {
      aff: `s:${S} m:${h} v:${r} p:.`, q: `m:${up} s:${s} v:${r} p:?`, neg: `s:${S} m:${h} +n:n't v:${r} p:.`,
      short: `Yes, ${s} ${h}. · No, ${s} ${h}n't.` }; },
    cap: { q: "HAVE e HAS vão pra frente. O particípio fica no lugar.", neg: "have not = haven't · has not = hasn't." } },
  { id: "wh", t: "Wh- questions", pt: "where · what time · when",
    ex: [["He", "he", "live", "s", "does", "in Rio", "Where"], ["She", "she", "start", "s", "does", "work at nine", "What time"], ["They", "they", "play", "", "do", "on Sundays", "When"]],
    make([S, s, v, x, aux, r, w]) {
      const up = aux[0].toUpperCase() + aux.slice(1);
      const rest = r === "work at nine" ? ["o:work", "r:at nine"] : [`r:${r}`];
      const restQ = rest.join(" "), only = rest.filter(t => !t.startsWith("r:")).join(" ");
      return {
        aff: `s:${S} v:${v}${x ? ` +x:${x}` : ""} ${restQ} p:.`, q: `a:${up} s:${s} v:${v} ${restQ} p:?`, neg: `w:${w} a:${aux} s:${s} v:${v} ${only} p:?`,
        merge: x ? { x: "a" } : {}, merge2: { r: "w" }, short: "" };
    },
    labels: { aff: "Statement", q: "Yes / no question", neg: "Wh- question" },
    cap: { q: "Primeiro a pergunta de sim ou não, com DO ou DOES na frente.", neg: "A informação (in Rio, at nine…) vira a palavra de pergunta, e ela vai lá pro começo." } },
];

/* ---------- numbers ---------- */
const KN_ONES = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
const KN_TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
function knWords(n, uk) {
  n = Math.floor(Math.abs(n));
  if (n < 20) return KN_ONES[n];
  if (n < 100) return KN_TENS[Math.floor(n / 10)] + (n % 10 ? "-" + KN_ONES[n % 10] : "");
  if (n < 1000) return KN_ONES[Math.floor(n / 100)] + " hundred" + (n % 100 ? (uk ? " and " : " ") + knWords(n % 100, uk) : "");
  const big = [[1e9, "billion"], [1e6, "million"], [1e3, "thousand"]];
  for (const [v, w] of big) if (n >= v) { const r = n % v; return knWords(Math.floor(n / v), uk) + " " + w + (r ? (r < 100 && uk ? " and " : " ") + knWords(r, uk) : ""); }
  return "";
}
function knYear(n) {
  if (n < 1000 || n > 2099) return null;
  if (n >= 2000 && n < 2010) return n === 2000 ? "two thousand" : "two thousand " + KN_ONES[n % 10];
  const a = Math.floor(n / 100), b = n % 100;
  if (b === 0) return knWords(a) + " hundred";
  return knWords(a) + " " + (b < 10 ? "oh-" + KN_ONES[b] : knWords(b));
}
const KN_ORD = ["", "first", "second", "third", "fourth", "fifth", "sixth", "seventh", "eighth", "ninth", "tenth", "eleventh", "twelfth", "thirteenth", "fourteenth", "fifteenth", "sixteenth", "seventeenth", "eighteenth", "nineteenth", "twentieth"];
function knOrd(n) { if (n <= 20) return KN_ORD[n]; if (n % 10 === 0) return KN_TENS[n / 10].replace(/y$/, "ieth"); return KN_TENS[Math.floor(n / 10)] + "-" + KN_ORD[n % 10]; }
const knSuf = n => (n % 100 >= 11 && n % 100 <= 13) ? "th" : ({ 1: "st", 2: "nd", 3: "rd" }[n % 10] || "th");

/* ---------- alphabet families ----------
   letter · name in Portuguese · how it sounds in English, written the Brazilian way · what TTS should say */
const KA_FAM = [
  { k: "vow", t: "As vogais", d: "As vogais trocam de som. O A vira \"ei\", o E vira \"i\" e o I vira \"ai\". É aqui que mora a maior confusão.",
    L: [["A", "a", "ei"], ["E", "ê", "i"], ["I", "i", "ai"], ["O", "ó", "ou"], ["U", "u", "iu"]] },
  { k: "ee", t: "A família do \"i\"", d: "Em português elas terminam em \"ê\": bê, cê, dê, gê… Em inglês, esse \"ê\" vira \"i\".",
    L: [["B", "bê", "bi"], ["C", "cê", "si"], ["D", "dê", "di"], ["G", "gê", "dji"], ["P", "pê", "pi"], ["T", "tê", "ti"], ["V", "vê", "vi"], ["Z", "zê", "zi"]] },
  { k: "ef", t: "A família do \"é\"", d: "Efe, ele, eme, ene, esse. Em inglês é só tirar o E do final.",
    L: [["F", "efe", "ef"], ["L", "ele", "el"], ["M", "eme", "em"], ["N", "ene", "en"], ["S", "esse", "es"]] },
  { k: "solo", t: "Sem família", d: "Essas não combinam com nenhuma outra. O jeito é lembrar de algo que você já fala em inglês sem perceber.",
    L: [["H", "agá", "eitch", "como o número 8 (eight) com um \"tch\" no fim"], ["J", "jota", "djei", "DJ"], ["K", "cá", "kei", "K-pop"], ["Q", "quê", "kiu", "QR code"], ["R", "erre", "ár", "RPG"], ["W", "dáblio", "dâbliu", "www"], ["X", "xis", "éks", "X-Men"], ["Y", "ípsilon", "uái", "soa igual a why (por quê?)"]] },
];
const KA_SAY = { A: "A.", B: "B.", C: "C.", D: "D.", E: "E.", F: "F.", G: "G.", H: "H.", I: "I.", J: "J.", K: "K.", L: "L.", M: "M.", N: "N.", O: "O.", P: "P.", Q: "Q.", R: "R.", S: "S.", T: "T.", U: "U.", V: "V.", W: "W.", X: "X.", Y: "Y.", Z: "Z." };

/* ---------- prepositions of place ---------- */
const KP = [
  ["in", "dentro da caixa", "The ball is in the box."],
  ["on", "em cima da caixa", "The ball is on the box."],
  ["under", "embaixo da caixa", "The ball is under the box."],
  ["above", "acima da caixa (sem encostar)", "The ball is above the box."],
  ["next to", "ao lado da caixa", "The ball is next to the box."],
  ["between", "entre as caixas", "The ball is between the boxes."],
  ["behind", "atrás da caixa", "The ball is behind the box."],
  ["in front of", "na frente da caixa", "The ball is in front of the box."],
];
