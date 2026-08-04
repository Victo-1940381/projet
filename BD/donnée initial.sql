use ProjetJeu;

INSERT into plateformes(nom)
values ("atari 2600"),("atari 2800"),("game and watch"),("atari 5200"),("commodore 64"),("atari 7800"),("sega master system 2"),
("NES"),("mega drive"),("game gear"),("atari lynx"),("atari lynx 2"),("game boy"),("SNES"),("virtual boy"),("atari jaguar"),
("playstation 1"),("sega saturn"),("game boy colors"), ("nintendo 64"), ("nintendo gamecube"),("playstation 2"),("gameboy advance"),
("playstation 3"),("PSP"),("WII"),("DS"),("xbox 360"),("xbox"),("playstation vita"),("3DS"),("WII U"),("playstation 4"),("xbox one"),
("nintendo switch"),("playstation 5"),("xbox series"),("nintendo switch 2"),("ordinateur");

insert into type_jeu(nom)
values ("jeu de tir"),("beat'em up"),("jeux de combat"),("plateforme"),("action-aventure"),("infiltration"),("point and click"),("visual novel"),
("metroidvania"),("horreur"),("RPG"),("MMORPG"),("dungeon crawler"),("strategie en temps reel"),("strategie tout par tour"),("MOBA"),("tower defence"),
("gestion"),("simulation"),("survie"),("puzzle"),("deckbuilder"),("TCG"),("course automobile"),("sport"),("rythme"),("party game"),("roguelite"),("sandbox"),
("open world"),("souls-like");

-- mot de passe crypté avec bcrypt a l'aide de l'outil de hashage bcrypt de christiane sur apical.xyz 
insert into utilisateurs(nom,mot_de_passe,admin)
VALUES("ludo admin","$2a$10$bL65l6ygiiqsssmBvq8EpuGxdwP3KiDS3oVjIZABV98RAKlgeOAmm",true) ,
("ludo user","$2a$10$n1EWPMd7RInYSYZ9u9nzQuog0p1F.NON7b3xTPWZVHCtylNS0dVKu",false);
insert into status(nom)
values ("Approuvé"),("en attente");

insert into jeux (nom,note,status,date_de_sortie,creer_par)
values ("super mario 64",0.0,1,date('1996-06-23'),1),
("forza horizon 6",0.0,1,date('2026-05-19'),1);

insert into developpeurs (nom,annee_fondation,lieu_siege_social,creer_par,status)
values ("Nintendo", 1889,"Kyoto,Japon",1,1),
("Playground Games", 2009,"Royaume-Uni",1,1),
("Turn 10 Studios", 2003,"États-Unis",1,1);

insert into editeurs (nom,annee_fondation,creer_par,status)
values("Nintendo", 1889,1,1),
("Xbox Game Studios", 1994,1,1);

insert into developpeur_jeu(jeu,developpeur)
values(1,1),
(2,2),
(2,3);

insert into editeur_jeu(jeu,editeur)
values (1,1),
(2,2);

insert into plateforme_jeu(jeu,plateforme)
values (1,20),
(2,39),
(2,37),
(2,36);

insert into type_jeu_jeu (jeu,type_jeu)
values(1,4),
(1,5),
(2,24),
(2,30);


