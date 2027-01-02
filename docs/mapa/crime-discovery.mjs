import {catalog} from './data.mjs?v=20270102-am';
const root=document.getElementById('crime-discovery');
if(root){
const pl=o=>o?.pl||Object.values(o||{})[0]||{};
const entries=catalog.cases.map(c=>({id:c.id,place:catalog.places[c.place],title:pl(c.text)?.title||'',summary:pl(c.text)?.summary||'',years:c.years||[],source:c.source})).filter(c=>c.place?.center&&c.title);
const link=c=>'./?sprawa='+encodeURIComponent(c.id);
const months=['stycznia','lutego','marca','kwietnia','maja','czerwca','lipca','sierpnia','września','października','listopada','grudnia'];
const monthNum={};months.forEach((m,i)=>monthNum[m]=i);
const dayCard=document.getElementById('crime-day-card'),dayLabel=document.getElementById('crime-day-label');
const warsawDate=new Intl.DateTimeFormat('pl-PL',{timeZone:'Europe/Warsaw',year:'numeric',month:'2-digit',day:'2-digit'});
const events=[];
for(const c of entries){const text=c.summary+' '+c.title;const re=/\b(\d{1,2})\s+(stycznia|lutego|marca|kwietnia|maja|czerwca|lipca|sierpnia|września|października|listopada|grudnia)\s+(\d{4})\s*(?:r\.)?/gi;let m;while((m=re.exec(text))!==null){const d=Number(m[1]),mon=monthNum[m[2].toLowerCase()],year=Number(m[3]);if(d>=1&&d<=31&&new Date(Date.UTC(year,mon,d)).getUTCDate()===d)events.push({...c,day:d,month:mon,eventYear:year});}}
// Zweryfikowane rocznice redakcyjne, niezależne od opisów spraw na mapie.
const karachiCopy={"pl":["Wybuch podczas procesji w Karaczi","28 grudnia 2009 r. tysiące szyitów szły ulicami Karaczi w procesji z okazji Aszury, gdy na M.A. Jinnah Road eksplodowała bomba.","Zginęło kilkadziesiąt osób, w tym dzieci. W 2010 r. trzech podejrzanych uciekło spod policyjnej eskorty na terenie sądu. Jak ustaliła po latach redakcja „Dawn”, rodziny ofiar wciąż czekały na rozstrzygnięcie sprawy."],"en":["Bombing of a procession in Karachi","On 28 December 2009 thousands of Shia Muslims were marching through Karachi for Ashura when a bomb exploded on M.A. Jinnah Road.","Dozens died, including children. In 2010 three suspects escaped police custody at the court complex. Years later, Dawn reported that the victims’ families were still awaiting a verdict."],"de":["Bombenanschlag auf eine Prozession in Karatschi","Am 28. Dezember 2009 zogen Tausende Schiiten zu Aschura durch Karatschi, als auf der M.A. Jinnah Road eine Bombe explodierte.","Dutzende Menschen starben, darunter Kinder. 2010 entkamen drei Verdächtige auf dem Gerichtsgelände aus dem Polizeigewahrsam. Laut Dawn warteten die Angehörigen noch Jahre später auf ein Urteil."],"es":["Atentado durante una procesión en Karachi","El 28 de diciembre de 2009 miles de chiíes participaban en la procesión de Ashura en Karachi cuando estalló una bomba en la avenida M.A. Jinnah.","Murieron decenas de personas, entre ellas niños. En 2010 tres sospechosos escaparon de la custodia policial en el recinto judicial. Años después, Dawn informó de que las familias seguían esperando una sentencia."],"fr":["Attentat pendant une procession à Karachi","Le 28 décembre 2009, des milliers de chiites défilaient à Karachi pour l’Achoura lorsqu’une bombe a explosé sur M.A. Jinnah Road.","Des dizaines de personnes ont été tuées, dont des enfants. En 2010, trois suspects ont échappé à la surveillance de la police dans l’enceinte du tribunal. Des années plus tard, selon Dawn, les familles attendaient toujours un jugement."],"ja":["カラチの行列を襲った爆弾事件","2009年12月28日、カラチで数千人のシーア派信徒がアーシューラーの行進をしていたとき、M.A.ジンナー通りで爆弾が爆発した。","子どもを含む数十人が死亡した。2010年に容疑者3人が裁判所の敷地内で警察の監視を逃れて逃走した。地元紙ドーンによると、数年後も遺族は判決を待ち続けていた。"],"ru":["Взрыв во время шествия в Карачи","28 декабря 2009 года тысячи шиитов шли по Карачи в день Ашуры, когда на улице М.А. Джинна взорвалась бомба.","Погибли десятки людей, в том числе дети. В 2010 году трое подозреваемых сбежали из-под стражи на территории суда. Как писала газета Dawn, даже спустя годы семьи погибших всё ещё ждали решения суда."],"zh":["卡拉奇游行爆炸案","2009年12月28日，数千名什叶派穆斯林在卡拉奇参加阿舒拉日游行时，真纳大道上发生炸弹爆炸。","包括儿童在内的数十人遇难。2010年，三名嫌疑人在法院内逃脱警方看管。据《黎明报》多年后报道，遇难者家属当时仍在等待判决。"]};
const becketCopy={"pl":["Zabójstwo arcybiskupa w katedrze w Canterbury","29 grudnia 1170 roku czterej rycerze króla Henryka II przybyli do katedry w Canterbury. Chcieli, by arcybiskup Tomasz Becket zdjął ekskomunikę ze stronników monarchy.","Becket odmówił. Rycerze zaatakowali go mieczami i zabili w świątyni. Arcybiskup, dawny kanclerz i przyjaciel króla, od lat spierał się z nim o granice władzy monarchy i Kościoła. Po śmierci Becketa jego grób stał się celem pielgrzymek."],"en":["An archbishop murdered in Canterbury Cathedral","On 29 December 1170, four of Henry II’s knights came to Canterbury Cathedral. They demanded that Archbishop Thomas Becket lift the excommunication of the king’s supporters.","Becket refused. The knights attacked him with swords and killed him inside the cathedral. Once the king’s chancellor and friend, Becket had spent years disputing the limits of royal and Church authority with Henry. His tomb became a place of pilgrimage."],"fr":["Meurtre d’un archevêque dans la cathédrale de Canterbury","Le 29 décembre 1170, quatre chevaliers d’Henri II se rendirent à la cathédrale de Canterbury. Ils exigèrent de l’archevêque Thomas Becket qu’il lève l’excommunication de partisans du roi.","Becket refusa. Les chevaliers le tuèrent à coups d’épée dans la cathédrale. Ancien chancelier et ami du roi, il s’opposait depuis des années à Henri sur les limites du pouvoir royal et de celui de l’Église. Sa tombe devint un lieu de pèlerinage."],"de":["Mord am Erzbischof in der Kathedrale von Canterbury","Am 29. Dezember 1170 kamen vier Ritter Heinrichs II. in die Kathedrale von Canterbury. Sie verlangten von Erzbischof Thomas Becket, die Exkommunikation von Anhängern des Königs aufzuheben.","Becket weigerte sich. Die Ritter töteten ihn in der Kathedrale mit ihren Schwertern. Der frühere Kanzler und Freund des Königs hatte jahrelang mit Heinrich über die Grenzen der Macht von Krone und Kirche gestritten. Sein Grab wurde zum Pilgerziel."],"es":["Asesinato de un arzobispo en la catedral de Canterbury","El 29 de diciembre de 1170, cuatro caballeros de Enrique II llegaron a la catedral de Canterbury. Exigieron al arzobispo Tomás Becket que levantara la excomunión de varios partidarios del rey.","Becket se negó. Los caballeros lo mataron a espadazos en la catedral. El antiguo canciller y amigo del rey llevaba años enfrentado a Enrique por los límites del poder de la Corona y de la Iglesia. Su tumba se convirtió en lugar de peregrinación."],"ru":["Убийство архиепископа в Кентерберийском соборе","29 декабря 1170 года четыре рыцаря Генриха II прибыли в Кентерберийский собор. Они потребовали от архиепископа Томаса Бекета отменить отлучение сторонников короля от церкви.","Бекет отказался. Рыцари убили его мечами прямо в соборе. Бывший канцлер и друг короля годами спорил с Генрихом о границах власти монарха и церкви. Могила Бекета стала местом паломничества."],"zh":["坎特伯雷大教堂的大主教遇害案","1170年12月29日，亨利二世的四名骑士来到坎特伯雷大教堂，要求大主教托马斯·贝克特撤销对国王支持者的绝罚。","贝克特拒绝了。骑士们在教堂内挥剑将他杀害。贝克特曾是国王的大法官和好友，多年来却因王权与教权的界限与亨利争执不下。他的墓地后来成为朝圣地。"],"ja":["カンタベリー大聖堂での大司教殺害事件","1170年12月29日、ヘンリー2世に仕える4人の騎士がカンタベリー大聖堂を訪れ、トマス・ベケット大司教に国王の支持者への破門を解くよう迫った。","ベケットが拒むと、騎士たちは聖堂内で剣を振るい、大司教を殺害した。かつて国王の大法官であり友人でもあったベケットは、王権と教会の権限の境界を巡り、長年ヘンリーと対立していた。墓は後に巡礼地となった。"]};
const barajasCopy={"pl":["Zamach na lotnisku Barajas w Madrycie","30 grudnia 2006 r. około godziny dziewiątej na parkingu przy terminalu T4 eksplodował samochód pułapka. Wcześniej trzy telefony w imieniu ETA ostrzegły służby o zamachu.","Mimo ewakuacji zginęli dwaj obywatele Ekwadoru, Carlos Alonso Palate i Diego Armando Estacio. Zamach przerwał ogłoszone dziewięć miesięcy wcześniej zawieszenie broni. W 2010 r. hiszpański sąd Audiencia Nacional skazał trzech sprawców."],"en":["The bombing at Madrid’s Barajas airport","At about 9 am on 30 December 2006 a car bomb exploded in the Terminal 4 car park. Three calls made in ETA’s name had warned emergency services of the attack.","Despite the evacuation, two Ecuadorians, Carlos Alonso Palate and Diego Armando Estacio, died. The bombing broke a ceasefire announced nine months earlier. In 2010 Spain’s Audiencia Nacional convicted three men over the attack."],"fr":["L’attentat à l’aéroport de Madrid-Barajas","Le 30 décembre 2006 vers 9 heures, une voiture piégée a explosé dans le parking du terminal 4. Trois appels passés au nom de l’ETA avaient alerté les secours.","Malgré l’évacuation, deux Équatoriens, Carlos Alonso Palate et Diego Armando Estacio, ont perdu la vie. L’attentat a rompu le cessez-le-feu annoncé neuf mois plus tôt. En 2010, l’Audiencia Nacional espagnole a condamné trois hommes pour cet attentat."],"de":["Der Anschlag am Flughafen Madrid-Barajas","Am 30. Dezember 2006 gegen 9 Uhr explodierte im Parkhaus von Terminal 4 eine Autobombe. Zuvor hatten drei Anrufe im Namen der ETA die Rettungsdienste gewarnt.","Trotz der Evakuierung starben zwei Ecuadorianer, Carlos Alonso Palate und Diego Armando Estacio. Der Anschlag brach die neun Monate zuvor verkündete Waffenruhe. 2010 verurteilte die spanische Audiencia Nacional drei Männer wegen des Anschlags."],"es":["El atentado de la T4 de Madrid-Barajas","El 30 de diciembre de 2006, hacia las nueve de la mañana, estalló un coche bomba en el aparcamiento de la T4. Tres llamadas en nombre de ETA habían alertado a los servicios de emergencia.","Pese a la evacuación, murieron dos ciudadanos ecuatorianos, Carlos Alonso Palate y Diego Armando Estacio. El atentado rompió el alto el fuego anunciado nueve meses antes. En 2010 la Audiencia Nacional condenó a tres hombres por el atentado."],"ru":["Взрыв в мадридском аэропорту Барахас","30 декабря 2006 года около девяти утра на парковке четвёртого терминала взорвался заминированный автомобиль. До этого в экстренные службы поступили три звонка с предупреждениями от имени ЭТА.","Несмотря на эвакуацию, погибли два гражданина Эквадора, Карлос Алонсо Палате и Диего Армандо Эстасио. Взрыв нарушил перемирие, объявленное девятью месяцами ранее. В 2010 году испанский суд Audiencia Nacional осудил троих участников теракта."],"zh":["马德里巴拉哈斯机场爆炸案","2006年12月30日上午9时左右，4号航站楼停车场内一枚汽车炸弹爆炸。此前，应急部门接到三通以埃塔组织名义打来的预警电话。","尽管进行了疏散，两名厄瓜多尔公民卡洛斯·阿隆索·帕拉特和迭戈·阿曼多·埃斯塔西奥仍不幸遇难。这次袭击打破了九个月前宣布的停火。2010年，西班牙国家法院判处三名涉案人员有罪。"],"ja":["マドリード・バラハス空港爆破事件","2006年12月30日午前9時ごろ、第4ターミナルの駐車場で自動車爆弾が爆発した。事前にETAを名乗る予告電話が緊急対応機関に計3回あった。","避難が行われたが、エクアドル国籍のカルロス・アロンソ・パラテさんとディエゴ・アルマンド・エスタシオさんが死亡した。事件で9か月前に宣言された停戦が破られた。2010年、スペインの全国管区裁判所は事件に関わった3人に有罪判決を言い渡した。"]};
const humboldtCopy={"pl":["Trzy zabójstwa pod Humboldt. Biuro szeryfa wiedziało o groźbach","31 grudnia 1993 r. w domu na farmie pod Humboldt w Nebrasce znaleziono ciała Brandona Teeny, Lisy Lambert i Phillipa DeVine’a. Sześć dni wcześniej Brandon zgłosił, że został zgwałcony.","Z akt sądowych wynika, że biuro szeryfa wiedziało o groźbach pod adresem Brandona. Jego siostra zadzwoniła do szeryfa 27 grudnia, bo Brandon obawiał się o życie. Za wszystkie trzy zabójstwa skazano Johna Lottera i Thomasa Nissena. Losy Brandona stały się inspiracją dla filmu „Nie czas na łzy”."],"en":["Three murders near Humboldt. The sheriff’s office knew of the threats","On 31 December 1993 Brandon Teena, Lisa Lambert and Phillip DeVine were found dead in a farmhouse near Humboldt, Nebraska. Six days earlier Brandon had reported being raped.","Court records show that the sheriff’s office knew of threats against Brandon. On 27 December his sister called the sheriff to say Brandon feared for his life. John Lotter and Thomas Nissen were convicted of all three murders. Brandon’s story inspired the film Boys Don’t Cry."],"fr":["Trois meurtres près de Humboldt. Le bureau du shérif connaissait les menaces","Le 31 décembre 1993, Brandon Teena, Lisa Lambert et Phillip DeVine ont été retrouvés morts dans une ferme près de Humboldt, au Nebraska. Six jours auparavant, Brandon avait signalé avoir été violé.","Selon le dossier judiciaire, le bureau du shérif connaissait les menaces visant Brandon. Le 27 décembre, sa sœur a appelé le shérif pour dire que Brandon craignait pour sa vie. John Lotter et Thomas Nissen ont été condamnés pour les trois meurtres. La vie de Brandon a inspiré le film Boys Don’t Cry."],"de":["Dreifachmord bei Humboldt. Das Büro des Sheriffs wusste von den Drohungen","Am 31. Dezember 1993 wurden Brandon Teena, Lisa Lambert und Phillip DeVine in einem Farmhaus bei Humboldt in Nebraska tot aufgefunden. Sechs Tage zuvor hatte Brandon eine Vergewaltigung angezeigt.","Laut Gerichtsakten wusste das Büro des Sheriffs von Drohungen gegen Brandon. Am 27. Dezember rief seine Schwester den Sheriff an und berichtete, Brandon fürchte um sein Leben. John Lotter und Thomas Nissen wurden wegen aller drei Morde verurteilt. Brandons Geschichte inspirierte den Film Boys Don’t Cry."],"es":["Tres asesinatos cerca de Humboldt. La oficina del sheriff conocía las amenazas","El 31 de diciembre de 1993 hallaron los cuerpos de Brandon Teena, Lisa Lambert y Phillip DeVine en una granja cerca de Humboldt, Nebraska. Seis días antes Brandon había denunciado que lo habían violado.","Según el expediente judicial, la oficina del sheriff sabía que Brandon había recibido amenazas. El 27 de diciembre su hermana llamó al sheriff para decirle que Brandon temía por su vida. John Lotter y Thomas Nissen fueron condenados por los tres asesinatos. La historia de Brandon inspiró la película Boys Don’t Cry."],"ru":["Три убийства близ Гумбольдта. В офисе шерифа знали об угрозах","31 декабря 1993 года на ферме близ Гумбольдта в Небраске нашли тела Брэндона Тины, Лизы Ламберт и Филлипа Девайна. За шесть дней до этого Брэндон сообщил об изнасиловании.","Из материалов суда следует, что в офисе шерифа знали об угрозах Брэндону. 27 декабря его сестра позвонила шерифу и сказала, что Брэндон опасается за свою жизнь. Джона Лоттера и Томаса Ниссена осудили за все три убийства. История Брэндона легла в основу фильма «Парни не плачут»."],"zh":["洪堡附近三人遇害，警长办公室此前已知有人发出威胁","1993年12月31日，布兰登·蒂纳、莉萨·兰伯特和菲利普·德瓦恩的遗体在内布拉斯加州洪堡附近的一处农舍被发现。六天前，布兰登曾报警称自己遭到强奸。","法庭记录显示，警长办公室知道布兰登受到威胁。12月27日，他的家人打电话告诉警长，布兰登担心自己的生命安全。约翰·洛特和托马斯·尼森因这三起谋杀被定罪。布兰登的经历后来被改编成电影《男孩别哭》。"],"ja":["ハンボルト近郊の3人殺害事件　保安官事務所は脅迫を把握していた","1993年12月31日、ネブラスカ州ハンボルト近郊の農家でブランドン・ティーナ、リサ・ランバート、フィリップ・ディヴァインの遺体が見つかった。6日前、ブランドンは性暴力の被害を届け出ていた。","裁判記録によると、保安官事務所はブランドンへの脅迫を把握していた。12月27日には家族が保安官に電話し、本人が身の危険を感じていると伝えた。ジョン・ロッターとトーマス・ニッセンが3人の殺害で有罪となった。ブランドンの生涯は映画『ボーイズ・ドント・クライ』の題材となった。"]};
const bourbonCopy={"pl":["Nowy Orlean. Atak na Bourbon Street","1 stycznia 2025 r. około 3.15 w nocy na Bourbon Street wciąż trwały noworoczne obchody. W tłum wjechał pickup. W zamachu zginęło 14 osób, a dziesiątki zostały ranne.","Kierowca, Shamsud-Din Jabbar, wysiadł i otworzył ogień do policjantów. Dwóch funkcjonariuszy zostało rannych. Policjanci zastrzelili napastnika. FBI objęło pomocą także osoby, które były wtedy na ulicy, choć nie odniosły obrażeń fizycznych."],"en":["New Orleans. The Bourbon Street attack","At about 3:15 a.m. on 1 January 2025, New Year celebrations were still under way on Bourbon Street when a pickup drove into the crowd. Fourteen people were killed and dozens injured.","The driver, Shamsud-Din Jabbar, got out and fired at police, wounding two officers. Police shot him dead. The FBI also offered support to people who were there but had suffered no physical injuries."],"fr":["La Nouvelle-Orléans. L’attaque de Bourbon Street","Le 1er janvier 2025, vers 3 h 15, les festivités du Nouvel An se poursuivaient sur Bourbon Street lorsqu’un pick-up a foncé dans la foule. Quatorze personnes ont été tuées et des dizaines blessées.","Le conducteur, Shamsud-Din Jabbar, est sorti et a tiré sur la police, blessant deux agents. Les policiers l’ont abattu. Le FBI a aussi proposé son aide aux personnes présentes qui n’avaient pas été blessées physiquement."],"de":["New Orleans. Der Anschlag auf der Bourbon Street","Am 1. Januar 2025 gegen 3.15 Uhr feierten die Menschen auf der Bourbon Street noch den Jahreswechsel, als ein Pick-up in die Menge fuhr. 14 Menschen starben, Dutzende wurden verletzt.","Der Fahrer Shamsud-Din Jabbar stieg aus und schoss auf Polizisten. Zwei Beamte wurden verletzt. Die Polizei erschoss den Angreifer. Das FBI bot auch Menschen Hilfe an, die vor Ort gewesen und körperlich unverletzt geblieben waren."],"es":["Nueva Orleans. El ataque en Bourbon Street","El 1 de enero de 2025 hacia las 3:15 de la madrugada seguía la fiesta de Año Nuevo en Bourbon Street cuando una camioneta arrolló a la multitud. Murieron 14 personas y decenas resultaron heridas.","El conductor, Shamsud-Din Jabbar, bajó del vehículo y disparó contra la policía, hiriendo a dos agentes. La policía lo abatió. El FBI también ofreció apoyo a quienes estuvieron allí sin sufrir lesiones físicas."],"ru":["Новый Орлеан. Нападение на Бурбон-стрит","1 января 2025 года около 3:15 ночи на Бурбон-стрит ещё праздновали Новый год, когда в толпу въехал пикап. Погибли 14 человек, десятки получили ранения.","Водитель Шамсуд-Дин Джаббар вышел и открыл огонь по полицейским, ранив двоих. Полицейские застрелили нападавшего. ФБР предложило помощь и тем, кто был на улице, но не получил физических травм."],"zh":["新奥尔良波旁街袭击事件","2025年1月1日凌晨3时15分左右，波旁街上的人们仍在庆祝新年，一辆皮卡突然冲入人群。袭击造成14人死亡，数十人受伤。","司机沙姆苏丁·贾巴尔下车向警方开枪，打伤两名警员，随后被警方击毙。美国联邦调查局也向当时在场但身体没有受伤的人提供援助。"],"ja":["ニューオーリンズのバーボン通り襲撃事件","2025年1月1日午前3時15分ごろ、新年を祝う人々でにぎわうバーボン通りで、ピックアップトラックが群衆に突っ込んだ。14人が死亡し、数十人が負傷した。","運転していたシャムスディン・ジャバーは車を降りて警察に発砲し、警官2人が負傷した。男は警察に射殺された。米連邦捜査局は現場に居合わせてけがをしなかった人にも支援を申し出た。"]};
const trialCopy={"pl":["Numer rejestracyjny na banknocie. Proces w sprawie Lindbergha","2 stycznia 1935 roku w sądzie we Flemington w stanie New Jersey rozpoczął się proces Brunona Richarda Hauptmanna. Oskarżono go o zabójstwo porwanego syna lotnika Charlesa Lindbergha.","Do przełomu przyczynił się właściciel stacji benzynowej. Gdy klient zapłacił mu nietypowym banknotem, zapisał na nim numer rejestracyjny auta. W banku rozpoznano pieniądze z okupu. Numer doprowadził śledczych do Hauptmanna."],"en":["A licence plate on a banknote. The Lindbergh trial","On 2 January 1935 Bruno Richard Hauptmann went on trial in Flemington, New Jersey, accused of murdering aviator Charles Lindbergh’s kidnapped son.","A petrol station owner had written a customer’s licence plate number on an unusual note he accepted as payment. A bank identified it as part of the ransom. Investigators traced the plate to Hauptmann."],"fr":["Une plaque sur un billet. Le procès de l’affaire Lindbergh","Le 2 janvier 1935, à Flemington dans le New Jersey, s’ouvrait le procès de Bruno Richard Hauptmann, accusé du meurtre du fils enlevé de l’aviateur Charles Lindbergh.","Un pompiste avait inscrit le numéro d’immatriculation d’un client sur un billet inhabituel reçu en paiement. La banque reconnut un billet de la rançon. Le numéro mena les enquêteurs à Hauptmann."],"de":["Ein Kennzeichen auf einem Geldschein. Der Lindbergh-Prozess","Am 2. Januar 1935 begann in Flemington, New Jersey, der Prozess gegen Bruno Richard Hauptmann. Er war angeklagt, den entführten Sohn des Piloten Charles Lindbergh ermordet zu haben.","Ein Tankstellenbesitzer hatte das Kennzeichen eines Kunden auf einem ungewöhnlichen Geldschein notiert. Die Bank erkannte den Schein als Teil des Lösegeldes. Das Kennzeichen führte die Ermittler zu Hauptmann."],"es":["Una matrícula en un billete. El juicio del caso Lindbergh","El 2 de enero de 1935 comenzó en Flemington, Nueva Jersey, el juicio de Bruno Richard Hauptmann, acusado de asesinar al hijo secuestrado del aviador Charles Lindbergh.","El dueño de una gasolinera anotó la matrícula de un cliente en un billete poco común que recibió como pago. El banco lo identificó como parte del rescate. La matrícula condujo a los investigadores hasta Hauptmann."],"ru":["Номер машины на купюре. Суд по делу Линдберга","2 января 1935 года во Флемингтоне, штат Нью-Джерси, начался суд над Бруно Рихардом Гауптманом. Его обвиняли в убийстве похищенного сына лётчика Чарльза Линдберга.","Владелец заправки записал номер машины клиента на необычной купюре, которой тот расплатился. В банке выяснили, что купюра была частью выкупа. Номер вывел следователей на Гауптмана."],"zh":["钞票上的车牌号与林德伯格案审判","1935年1月2日，布鲁诺·理查德·豪普特曼在新泽西州弗莱明顿受审。他被控杀害飞行员查尔斯·林德伯格遭绑架的儿子。","一位加油站老板在顾客用来付款的一张少见的钞票上记下了车牌号。银行发现这张钞票属于赎金。调查人员循着车牌号找到了豪普特曼。"],"ja":["紙幣に残された車の番号とリンドバーグ事件の裁判","1935年1月2日、ニュージャージー州フレミントンでブルーノ・リヒャルト・ハウプトマンの裁判が始まった。誘拐された飛行士チャールズ・リンドバーグの息子を殺害した罪に問われていた。","ガソリンスタンドの経営者が、客から受け取った珍しい紙幣に車のナンバーを書き留めていた。銀行で身代金の一部と判明し、その番号から捜査員はハウプトマンにたどり着いた。"]};
const editorialEvents=[{"id":"editorial-flemington-1935","day":2,"month":0,"eventYear":1935,"title":"Numer rejestracyjny na banknocie. Proces w sprawie Lindbergha","summary":"2 stycznia 1935 roku w sądzie we Flemington w stanie New Jersey rozpoczął się proces Brunona Richarda Hauptmanna. Oskarżono go o zabójstwo porwanego syna lotnika Charlesa Lindbergha. Do przełomu przyczynił się właściciel stacji benzynowej. Gdy klient zapłacił mu nietypowym banknotem, zapisał na nim numer rejestracyjny auta. W banku rozpoznano pieniądze z okupu. Numer doprowadził śledczych do Hauptmanna.","place":{"name":{"pl":"Flemington"},"country":"US"},"source":["Smithsonian Magazine","https://www.smithsonianmag.com/smart-news/the-trial-of-bruno-richard-hauptmann-accused-murderer-of-the-lindbergh-baby-began-in-new-jersey-on-this-day-in-1935-180985694/"]},{"id":"editorial-bourbon-2025","day":1,"month":0,"eventYear":2025,"title":"Nowy Orlean. Atak na Bourbon Street","summary":"1 stycznia 2025 r. około 3.15 w nocy na Bourbon Street wciąż trwały noworoczne obchody. W tłum wjechał pickup. W zamachu zginęło 14 osób, a dziesiątki zostały ranne. Kierowca, Shamsud-Din Jabbar, wysiadł i otworzył ogień do policjantów. Dwóch funkcjonariuszy zostało rannych. Policjanci zastrzelili napastnika. FBI objęło pomocą także osoby, które były wtedy na ulicy, choć nie odniosły obrażeń fizycznych.","place":{"name":{"pl":"Nowy Orlean"},"country":"US"},"source":["FBI","https://www.fbi.gov/news/press-releases/bourbon-street-attack-investigation-updates"]},{"id":"editorial-humboldt-1993","day":31,"month":11,"eventYear":1993,"title":"Trzy zabójstwa pod Humboldt. Biuro szeryfa wiedziało o groźbach","summary":"31 grudnia 1993 r. w domu na farmie pod Humboldt w Nebrasce znaleziono ciała Brandona Teeny, Lisy Lambert i Phillipa DeVine’a. Sześć dni wcześniej Brandon zgłosił, że został zgwałcony. Z akt sądowych wynika, że biuro szeryfa wiedziało o groźbach pod adresem Brandona. Jego siostra zadzwoniła do szeryfa 27 grudnia, bo Brandon obawiał się o życie. Za wszystkie trzy zabójstwa skazano Johna Lottera i Thomasa Nissena. Losy Brandona stały się inspiracją dla filmu „Nie czas na łzy”.","place":{"name":{"pl":"Humboldt, Nebraska"},"country":"US"},"source":["Nebraska Supreme Court (Justia)","https://law.justia.com/cases/nebraska/supreme-court/2001/022.html"]},{"id":"editorial-barajas-2006","day":30,"month":11,"eventYear":2006,"title":"Zamach na lotnisku Barajas w Madrycie","summary":"30 grudnia 2006 r. około godziny dziewiątej na parkingu przy terminalu T4 eksplodował samochód pułapka. Wcześniej trzy telefony w imieniu ETA ostrzegły służby o zamachu. Mimo ewakuacji zginęli dwaj obywatele Ekwadoru, Carlos Alonso Palate i Diego Armando Estacio. Zamach przerwał ogłoszone dziewięć miesięcy wcześniej zawieszenie broni. W 2010 r. hiszpański sąd Audiencia Nacional skazał trzech sprawców.","place":{"name":{"pl":"Madryt"},"country":"ES"},"source":["RTVE","https://www.rtve.es/noticias/20161230/se-cumplen-diez-anos-del-atentado-t-4-con-eta-derrotada/1461680.shtml"]},{"id":"editorial-becket-1170","day":29,"month":11,"eventYear":1170,"title":"Zabójstwo arcybiskupa w katedrze w Canterbury","summary":"29 grudnia 1170 roku czterej rycerze króla Henryka II przybyli do katedry w Canterbury. Chcieli, by arcybiskup Tomasz Becket zdjął ekskomunikę ze stronników monarchy. Becket odmówił. Rycerze zaatakowali go mieczami i zabili w świątyni. Arcybiskup, dawny kanclerz i przyjaciel króla, od lat spierał się z nim o granice władzy monarchy i Kościoła. Po śmierci Becketa jego grób stał się celem pielgrzymek.","place":{"name":{"pl":"Canterbury"},"country":"GB"},"source":["Canterbury Cathedral","https://learning.canterbury-cathedral.org/a-walk-through-time/becket/"]},{"id":"editorial-karachi-2009","day":28,"month":11,"eventYear":2009,"title":"Wybuch podczas procesji w Karaczi","summary":"28 grudnia 2009 r. tysiące szyitów szły ulicami Karaczi w procesji z okazji Aszury, gdy na M.A. Jinnah Road eksplodowała bomba. Zginęło kilkadziesiąt osób, w tym dzieci. W 2010 r. trzech podejrzanych uciekło spod policyjnej eskorty na terenie sądu. Jak ustaliła po latach redakcja „Dawn”, rodziny ofiar wciąż czekały na rozstrzygnięcie sprawy.","place":{"name":{"pl":"Karaczi"},"country":"PK"},"source":["Dawn","https://www.dawn.com/news/1846284/15-years-on-no-clue-found-to-perpetrators-of-ashura-carnage"]},{
 id:'editorial-covina-2008',day:24,month:11,eventYear:2008,
 title:'Przebrany za Mikołaja zabił dziewięć osób i podpalił dom',
 summary:'24 grudnia 2008 roku Bruce Pardo, ubrany w strój Świętego Mikołaja, zaatakował uczestników rodzinnego przyjęcia w Covinie w Kalifornii. Zastrzelił dziewięć osób i podpalił dom. Następnie odebrał sobie życie.',
 place:{name:{pl:'Covina'},country:'US'},
 source:['Los Angeles Times','https://www.latimes.com/archives/blogs/the-homicide-report-blog/story/2009-02-21/covina-woman-70-and-husband-among-nine-family-members-slain'],
 podcastSearch:'https://www.youtube.com/watch?v=39l7HIAo9Io&t=2s'
}];
const story=dayCard.querySelector('.day-copy');
const empty=dayCard.querySelector('.day-empty');
const more=story.querySelector('[aria-controls="past-extra"]');
const extra=story.querySelector('#past-extra');
const plurals=new Intl.PluralRules('pl');
function expand(on) {
  extra.hidden=!on;
  more.setAttribute('aria-expanded',String(on));
  more.textContent=on?'Zwiń ↑':'Czytaj więcej ↓';
}
more.addEventListener('click',()=>expand(extra.hidden));
const anniversary={"pl":["Zamach na Benazir Bhutto","27 grudnia 2007 r. Benazir Bhutto opuszczała wiec wyborczy w Rawalpindi, gdy obok jej samochodu eksplodował ładunek.","Zginęły była premier Pakistanu i 24 inne osoby. Komisja ONZ ustaliła, że policja zmyła wodą miejsce zamachu i nie zabezpieczyła dowodów, co nieodwracalnie zaszkodziło śledztwu."],"en":["Assassination of Benazir Bhutto","On 27 December 2007 a bomb exploded beside Benazir Bhutto’s car as she left a rally in Rawalpindi.","The former Pakistani prime minister and 24 others died. A UN inquiry found that police irreparably harmed the investigation by washing down the scene and failing to preserve evidence."],"fr":["L’assassinat de Benazir Bhutto","Le 27 décembre 2007, une bombe a explosé près de la voiture de Benazir Bhutto à la sortie d’un meeting à Rawalpindi.","L’ancienne Première ministre pakistanaise et 24 autres personnes ont péri. Selon une commission de l’ONU, en lavant les lieux à grande eau et en négligeant de préserver les preuves, la police a irrémédiablement compromis l’enquête."],"de":["Das Attentat auf Benazir Bhutto","Am 27. Dezember 2007 explodierte neben Benazir Bhuttos Wagen eine Bombe, als sie eine Wahlkundgebung in Rawalpindi verließ.","Die frühere pakistanische Premierministerin und 24 weitere Menschen starben. Laut UN-Kommission schadete die Polizei den Ermittlungen unwiederbringlich, weil sie den Tatort abspritzte und Beweise nicht sicherte."],"es":["El asesinato de Benazir Bhutto","El 27 de diciembre de 2007 estalló una bomba junto al coche de Benazir Bhutto cuando salía de un mitin en Rawalpindi.","Murieron la ex primera ministra pakistaní y otras 24 personas. Una comisión de la ONU concluyó que la policía perjudicó irreparablemente la investigación al lavar la escena y no preservar las pruebas."],"ru":["Убийство Беназир Бхутто","27 декабря 2007 года рядом с автомобилем Беназир Бхутто прогремел взрыв, когда она покидала митинг в Равалпинди.","Погибли бывшая глава правительства Пакистана и ещё 24 человека. По заключению комиссии ООН, полиция нанесла непоправимый ущерб расследованию, смыв следы водой и не сохранив улики."],"zh":["贝娜齐尔·布托遇刺","2007年12月27日，贝娜齐尔·布托离开拉瓦尔品第的一场竞选集会时，一枚炸弹在她的汽车旁爆炸。","这位巴基斯坦前总理和另外24人遇难。联合国调查委员会认定，警方用水冲洗现场，未能保存证据，给调查造成了无法挽回的损害。"],"ja":["ベナジル・ブット元首相暗殺","2007年12月27日、ベナジル・ブット氏がラワルピンディの選挙集会を離れる際、車のそばで爆弾が爆発した。","パキスタンの元首相とほか24人が死亡した。国連調査委員会は、警察が現場を水で洗い流し証拠を保全しなかったため、捜査に取り返しのつかない損害が生じたと結論づけた。"]};
let localizeAnniversary;
new MutationObserver(()=>localizeAnniversary?.()).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
function renderToday(now) {
  const parts=Object.fromEntries(warsawDate.formatToParts(now).map(p=>[p.type,p.value]));
  const today=[parts.year,parts.month,parts.day].join('-');
  if(dayLabel.dateTime===today) return;
  const year=Number(parts.year),m=Number(parts.month)-1,d=Number(parts.day);
  dayLabel.textContent=d+' '+months[m];
  dayLabel.dateTime=today;
  localizeAnniversary=null;
  extra.querySelector('[data-bhutto]')?.remove();
  const found=[...editorialEvents,...events].filter(e=>e.day===d&&e.month===m).sort((a,b)=>Number(b.id==='editorial-flemington-1935')-Number(a.id==='editorial-flemington-1935')||Number(b.id==='editorial-bourbon-2025')-Number(a.id==='editorial-bourbon-2025')||Number(b.id==='editorial-humboldt-1993')-Number(a.id==='editorial-humboldt-1993')||Number(b.id==='editorial-barajas-2006')-Number(a.id==='editorial-barajas-2006')||Number(b.id==='editorial-karachi-2009')-Number(a.id==='editorial-karachi-2009')||Number(b.id==='pk-benazir-bhutto-2007')-Number(a.id==='pk-benazir-bhutto-2007')||Number(!!b.podcastSearch)-Number(!!a.podcastSearch)||a.eventYear-b.eventYear);
  const [c,...others]=found.filter((e,i)=>found.findIndex(x=>x.id===e.id)===i);
  dayCard.querySelector('.day-loading').hidden=true;
  dayCard.querySelector('.story').hidden=false;
  expand(false);
  story.hidden=!c;
  empty.hidden=!!c;
  dayCard.querySelector('#past-year').textContent=c?.eventYear ?? d;
  const stamp=dayCard.querySelector('#past-stamp');
  stamp.textContent=(c?dayLabel.textContent:months[m]).toLocaleUpperCase('pl');
  stamp.setAttribute('font-size',stamp.textContent.length>11?'16':'21');
  if(!c) return;
  const years=year-c.eventYear;
  const unit={one:'rok',few:'lata',many:'lat'}[plurals.select(years)];
  const country=catalog.countries[c.place.country]?.pl || c.place.country;
  const place=c.place.name?.pl;
  story.querySelector('.day-meta').textContent=[
    place, country!==place && country, years>0?years+' '+unit+' temu':c.eventYear
  ].filter(Boolean).join(' · ');
  story.querySelector('h3').textContent=c.title;

  // Dziel opis między zdaniami. Nie urywaj dat, inicjałów ani słów.
  const text=c.summary.trim();
  const cut=text.search(/(?<=\p{Ll}{2}[.!?])\s+(?=[\p{Lu}\d„])/u);
  story.querySelector('.day-intro').textContent=cut>0?text.slice(0,cut):text;
  extra.querySelector('p').textContent=cut>0?text.slice(cut).trim():'';
  const mapLink=extra.querySelector('.day-map');
  if(c.podcastSearch){
    mapLink.href=c.podcastSearch;
    mapLink.textContent='Posłuchaj podcastu Crime Story Short →';
    mapLink.target='_blank';
    mapLink.rel='noopener noreferrer';
  } else {
    mapLink.href=link(c);
    mapLink.textContent='Zobacz sprawę na mapie →';
    mapLink.removeAttribute('target');
    mapLink.removeAttribute('rel');
  }
  const related=extra.querySelector('.day-others');
  related.replaceChildren();
  if(others.length) {
    related.textContent='Inne sprawy z tego dnia';
    for(const entry of others) {
      const a=document.createElement('a');
      a.href=link(entry);
      a.textContent=entry.eventYear+' · '+entry.title+' →';
      related.append(a);
    }
  }
  const source=story.querySelector('.day-source');
  const [name,url]=Array.isArray(c.source)?c.source:[];
  source.textContent='Źródło: ';
  if(name && /^https?:\/\//i.test(url)) {
    const a=document.createElement('a');
    a.href=url;
    a.target='_blank';
    a.rel='noopener noreferrer';
    a.textContent=name+' ↗';
    source.append(a);
  } else source.append(name||'materiały ze sprawy');
  const karachi=c.id==='editorial-karachi-2009';
  const becket=c.id==='editorial-becket-1170';
  const barajas=c.id==='editorial-barajas-2006';
  const trial=c.id==='editorial-flemington-1935';
  const bourbon=c.id==='editorial-bourbon-2025';
  const humboldt=c.id==='editorial-humboldt-1993';
  if(trial || bourbon || humboldt || barajas || becket || karachi || c.id==='pk-benazir-bhutto-2007'){
    const copy=trial?trialCopy:bourbon?bourbonCopy:humboldt?humboldtCopy:barajas?barajasCopy:becket?becketCopy:karachi?karachiCopy:anniversary;
    const figure=document.createElement('div'),image=document.createElement('img'),credit=document.createElement('a');
    figure.dataset.bhutto='';
    image.src='https://upload.wikimedia.org/wikipedia/commons/9/9b/Benazir_bhutto_1989.jpg';
    image.alt='Benazir Bhutto, 1989';
    image.width=260;
    image.style.maxWidth='100%';
    image.style.display='block';
    image.loading='lazy';
    credit.href='https://commons.wikimedia.org/wiki/File%3ABenazir_bhutto_1989.jpg';
    credit.textContent='Gerald B. Johnson / US DoD · Wikimedia Commons · Public domain';
    credit.target='_blank';credit.rel='noopener noreferrer';
    if(trial){
      image.src='https://upload.wikimedia.org/wikipedia/commons/a/ad/Hunterdon_County_Courthouse%2C_Flemington%2C_NJ.jpg';
      image.alt='Hunterdon County Courthouse, Flemington';
      credit.href='https://commons.wikimedia.org/wiki/File%3AHunterdon_County_Courthouse%2C_Flemington%2C_NJ.jpg';
      credit.textContent='Hunterdon County Courthouse · Zeete / Wikimedia Commons · CC BY-SA 4.0';
      mapLink.href='https://www.fbi.gov/history/cases-and-criminals/lindbergh-kidnapping';
      mapLink.textContent='FBI ↗';
      mapLink.target='_blank';mapLink.rel='noopener noreferrer';
    } else if(bourbon){
      image.src='https://upload.wikimedia.org/wikipedia/commons/9/93/Bourbon_Street_night_time_Nov_2005.jpg';
      image.alt='Bourbon Street, New Orleans, 2005';
      credit.href='https://commons.wikimedia.org/wiki/File%3ABourbon_Street_night_time_Nov_2005.jpg';
      credit.textContent='Bourbon Street, New Orleans, 2005 · Daquella manera / Wikimedia Commons · CC0 1.0';
      mapLink.href='https://www.theguardian.com/us-news/2025/jan/01/new-orleans-car-runs-into-crowd-bourbon-street';
      mapLink.textContent='The Guardian ↗';
      mapLink.target='_blank';mapLink.rel='noopener noreferrer';
    } else if(humboldt){
      image.src='https://upload.wikimedia.org/wikipedia/commons/6/6d/Humboldt%2C_Nebraska_West_Square_3rd_to_4th_1.JPG';
      image.alt='Humboldt, Nebraska · West Square · 2013';
      credit.href='https://commons.wikimedia.org/wiki/File%3AHumboldt%2C_Nebraska_West_Square_3rd_to_4th_1.JPG';
      credit.textContent='Humboldt, Nebraska · West Square, 2013 · Ammodramus / Wikimedia Commons · CC0 1.0';
      mapLink.href='https://nebraskapublicmedia.org/es/news/news-articles/a-documentary-brought-brandon-teenas-murder-to-a-national-audience-its-makers-are-working-on-a-sequel/';
      mapLink.textContent='Nebraska Public Media ↗';
      mapLink.target='_blank';mapLink.rel='noopener noreferrer';
    } else if(barajas){
      image.src='https://upload.wikimedia.org/wikipedia/commons/1/1e/Atentado_de_ETA_en_el_aeropuerto_de_Madrid_Barajas.jpg';
      image.alt='Madrid-Barajas · T4 · 15.01.2007';
      credit.href='https://commons.wikimedia.org/wiki/File%3AAtentado_de_ETA_en_el_aeropuerto_de_Madrid_Barajas.jpg';
      credit.textContent='Madrid-Barajas T4 · 15.01.2007 · Sebastián García / Wikimedia Commons · CC BY-SA 2.5';
      mapLink.href='https://elpais.com/elpais/2010/05/21/actualidad/1274429822_850215.html';
      mapLink.textContent='El País ↗';
      mapLink.target='_blank';mapLink.rel='noopener noreferrer';
    } else if(becket){
      image.src='https://upload.wikimedia.org/wikipedia/commons/8/8f/Place_of_murder_in_Canterbury_cathedral.jpg';
      image.alt='Canterbury Cathedral – Thomas Becket';
      credit.href='https://commons.wikimedia.org/wiki/File%3APlace_of_murder_in_Canterbury_cathedral.jpg';
      credit.textContent='Canterbury Cathedral · Jordy Schaap / Wikimedia Commons · CC BY-SA 4.0';
      mapLink.href='https://www.historic-uk.com/HistoryUK/HistoryofEngland/Thomas-Becket/';
      mapLink.textContent='Historic UK ↗';
      mapLink.target='_blank';mapLink.rel='noopener noreferrer';
    } else if(karachi){
      image.src='https://upload.wikimedia.org/wikipedia/commons/3/39/M._A._Jinnah_Road%2C_Karachi.jpg';
      image.alt='M.A. Jinnah Road, Karachi';
      credit.href='https://commons.wikimedia.org/wiki/File%3AM._A._Jinnah_Road%2C_Karachi.jpg';
      credit.textContent='M.A. Jinnah Road · Siddiqi / Wikimedia Commons · CC BY-SA 4.0';
      mapLink.href='https://www.theguardian.com/world/2009/dec/28/pakistan-suicide-attack-kills-30';
      mapLink.textContent='Associated Press / The Guardian ↗';
      mapLink.target='_blank';mapLink.rel='noopener noreferrer';
    }
    figure.append(image,credit);mapLink.before(figure);
    localizeAnniversary=()=>{
      const lang=document.documentElement.lang.split('-')[0];
      const code=Object.hasOwn(copy,lang)?lang:'pl';
      const [headline,intro,detail]=copy[code];
      story.querySelector('h3').textContent=headline;
      story.querySelector('.day-intro').textContent=intro;
      extra.querySelector('p').textContent=detail;
      story.querySelector('.day-meta').textContent=(trial?({ja:'フレミントン',zh:'弗莱明顿',ru:'Флемингтон'}[code]||'Flemington'):bourbon?({pl:'Nowy Orlean',fr:'La Nouvelle-Orléans',es:'Nueva Orleans',ja:'ニューオーリンズ',zh:'新奥尔良',ru:'Новый Орлеан'}[code]||'New Orleans'):humboldt?({ja:'ハンボルト',zh:'洪堡',ru:'Гумбольдт'}[code]||'Humboldt, Nebraska'):barajas?({pl:'Madryt',ja:'マドリード',zh:'马德里',ru:'Мадрид'}[code]||'Madrid'):becket?({ru:'Кентербери',ja:'カンタベリー',zh:'坎特伯雷'}[code]||'Canterbury'):karachi?({pl:'Karaczi',ru:'Карачи',ja:'カラチ',zh:'卡拉奇',de:'Karatschi'})[code]||'Karachi':'Rawalpindi')+' · '+new Intl.DisplayNames([code],{type:'region'}).of(trial||bourbon||humboldt?'US':barajas?'ES':becket?'GB':'PK')+' · '+new Intl.RelativeTimeFormat(code).format(-years,'year');
      source.firstChild.nodeValue=({pl:'Źródło',en:'Source',de:'Quelle',fr:'Source',es:'Fuente',ru:'Источник',ja:'出典',zh:'来源'})[code]+': ';
      if(!trial && !bourbon && !humboldt && !barajas && !karachi && !becket) source.querySelector('a').textContent=({pl:'ONZ',fr:'ONU',es:'ONU',ru:'ООН',ja:'国連',zh:'联合国'})[code]||'UN';
    };
    localizeAnniversary();
  }
}
// W Warszawie północ wypada o pełnej godzinie UTC zarówno zimą, jak i latem.
let dateTimer;
function syncToday() {
  clearTimeout(dateTimer);
  const now=Date.now(),hour=3600000;
  renderToday(now);
  dateTimer=setTimeout(syncToday,hour-now%hour+50);
}
window.addEventListener('pageshow',syncToday);
document.addEventListener('visibilitychange',()=>{if(!document.hidden) syncToday();});
syncToday();
import('./nearby.mjs?v=country-20261222')
  .then(({initNearby})=>initNearby(catalog.places,entries,link))
  .catch(error=>{
    console.error('Mapa okolicy:',error);
    document.getElementById('near-status').textContent='Nie udało się wczytać mapy okolicy. Odśwież stronę.';
  });
}
