drop database if exists ProjetJeu;
create database ProjetJeu;
use ProjetJeu;

create table utilisateurs (
id integer PRIMARY KEY not null auto_increment,
nom varchar(500) not NULL ,
mot_de_passe  varchar(255) not null,
admin boolean
);

create table status (
id integer PRIMARY KEY not null auto_increment,
nom varchar(255) not null
);

create table jeux (
id integer PRIMARY KEY not null auto_increment,
nom varchar(500) not null,
description Text,
note decimal(2,1) not null,
status integer not null,
date_de_sortie DATE not null,
creer_par integer not null,
foreign key (creer_par) REFERENCES utilisateurs(id) ON DELETE CASCADE,
foreign key (status) REFERENCES status(id) ON DELETE CASCADE

);

create table notes (
id integer PRIMARY KEY not null auto_increment,
creer_par integer not null,
jeu integer not null,
note decimal(2,1) not null,
description Text,
foreign key (creer_par) REFERENCES utilisateurs(id) ON DELETE CASCADE
);
create table type_jeu (
id integer PRIMARY KEY not null auto_increment,
nom varchar(255) not null
);
create table plateformes (
id integer PRIMARY KEY not null auto_increment,
nom varchar(255) not null
);
create table developpeurs (
id integer PRIMARY KEY not null auto_increment,
nom varchar(500) not null,
description Text,
annee_fondation integer not null,
lieu_siege_social varchar(255),
creer_par integer not null,
status integer not null,
foreign key (creer_par) REFERENCES utilisateurs(id) ON DELETE CASCADE,
foreign key (status) REFERENCES status(id) ON DELETE CASCADE
);
create table editeurs (
id integer PRIMARY KEY not null auto_increment,
nom varchar(500) not null,
description Text,
annee_fondation integer not null,
creer_par integer not null,
status integer not null,
foreign key (creer_par) REFERENCES utilisateurs(id) ON DELETE CASCADE,
foreign key (status) REFERENCES status(id) ON DELETE CASCADE
);
create table type_jeu_jeu (
jeu integer  not null,
type_jeu integer  not null,
primary key (jeu,type_jeu),
foreign key (jeu) REFERENCES jeux(id) ON DELETE CASCADE,
foreign key (type_jeu) REFERENCES type_jeu(id) ON DELETE CASCADE
);
create table plateforme_jeu (
jeu integer  not null,
plateforme integer not null,
primary key (jeu,plateforme),
foreign key (jeu) REFERENCES jeux(id) ON DELETE CASCADE,
foreign key (plateforme) REFERENCES plateformes(id) ON DELETE CASCADE
);
create table developpeur_jeu (
jeu integer  not null,
developpeur integer  not null,
primary key (jeu,developpeur),
foreign key (jeu) REFERENCES jeux(id) ON DELETE CASCADE,
foreign key (developpeur) REFERENCES developpeurs(id) ON DELETE CASCADE
); 
create table editeur_jeu (
jeu integer  not null,
editeur integer  not null,
primary key (jeu,editeur),
foreign key (jeu) REFERENCES jeux(id) ON DELETE CASCADE,
foreign key (editeur) REFERENCES editeurs(id) ON DELETE CASCADE
);

DELIMITER //

CREATE TRIGGER check_annee_jeu_before_insert_dev
BEFORE INSERT ON developpeurs
FOR EACH ROW
BEGIN
    -- On vérifie si l'année du jeu dépasse l'année courante
    IF NEW.annee_fondation > YEAR(CURRENT_DATE()) || NEW.annee_fondation < 0 THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'Erreur : L''année ne peut pas dépasser l''année actuelle !';
    END IF;
END;
//

DELIMITER ;
DELIMITER //

CREATE TRIGGER check_annee_jeu_before_insert_edit
BEFORE INSERT ON editeurs
FOR EACH ROW
BEGIN
    -- On vérifie si l'année du jeu dépasse l'année courante
    IF NEW.annee_fondation > YEAR(CURRENT_DATE()) || NEW.annee_fondation < 0 THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'Erreur : L''année ne peut pas dépasser l''année actuelle !';
    END IF;
END;
//

DELIMITER ;