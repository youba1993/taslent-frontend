import React from 'react';
import './Reglement.css';
import Collapsible from './Collapsible';
/** Village charter, one collapsible block per chapter. */
const Reglement = () => {
  return (
    <div className="reglement">
      <h1 id="reglement-general">Charte du village</h1>

      <div className="reglement-content">
        <Collapsible title="PRÉAMBULE:" defaultExpanded>
          <p>
            Fidèle aux engagements de nos ancêtres. Nous avons les éléments du passé, mais en même
            temps, nous les adaptons au présent. Nous avons travaillé selon les moyens disponibles
            afin de perpétuer le dynamisme vital de notre société. L'élaboration de ce document
            permet de poser une base, une référence pour les générations futures.
          </p>
        </Collapsible>

        <Collapsible title="CHAPITRE 1 : OBJECTIF">
          <h5>Article-1: </h5>
          <p>
            Une association dénommée : Comité Villageois TASLENT commune d'IGHRAM est créée,
            regroupant tous les citoyens du village.
          </p>
          <h5>Article-2: </h5>
          <p>
            Le siège de l'association situé à EL DJAMAA TASLENT pourra être transféré sur décision
            du comité à tout autre endroit situé dans le village.
          </p>
          <h5>Article-3: </h5>
          <p>
            Est considérée comme citoyen du village toute personne ayant vécu, séjourné ou ayant un
            attachement particulier au village. Toutefois, l'association est ouverte à toutes
            personnes physiques ou morales qui apporteront leurs contributions. Toute discrimination
            fondée sur la race, la religion ou toute autre considération n'a pas sa place dans notre
            communauté. Toute famille étrangère venant s'installer définitivement dans le village
            aura les mêmes droits et devoirs. tous ses droits lui seront accordés après consultation
            de tous les villageois en assemblée générale.
          </p>
          <h5>Article-4: </h5>
          <p>
            Pour avoir la qualité de citoyen du village, il faut s'acquitter de ses cotisations
            annuellement et ce avant le 31 janvier du début de l'exercice de chaque année. En cas de
            non-paiement, une lettre de rappel est envoyée à partir du 1er février pour inviter
            l'adhérent à honorer sa dette dans un délai d'un mois, mais en cas de non réponse (avant
            le 31 mars) Passé cette date, le destinataire n'est pas informé. n'est plus considéré
            comme un citoyen du village. Il peut toutefois régulariser sa situation au cours de
            l'année civile en cours avec une augmentation des cotisations. En payant les droits de
            réintégration ainsi que la cotisation en cours. - Les droits de réintégration sont fixés
            comme suit ; ... DA Pendant la période de non-paiement, l'intéressé perd tous ses droits
            vis-à-vis du comité villageois, la réintégration interviendra après le paiement des
            droits.
          </p>
          <h5>Article-5: </h5>
          <p>
            Le comité villageois est le seul représentant légitime des villageois auprès des
            autorités.
          </p>
        </Collapsible>

        <Collapsible title="CHAPITRE 2 : OBJECTIFS ET MISSIONS">
          <h5>Article-6: </h5>
          <p>
            {' '}
            Les objectifs du comité sont la recherche de solutions aux problèmes liés au
            développement du village afin d'améliorer le cadre de vie.
          </p>
          <ul>
            <li>Entraide (solidarité)</li>
            <li>A l'écoute des besoins des villageois</li>
            <li>Célébration des fêtes traditionnelles</li>
            <li>Création d'une journée 'fête de village'</li>
            <li>Promouvoir le village TASLENT</li>
            <li>Acquisition des outils et matériels nécessaires aux enterrements</li>
            <li>Acquisition du mobilier nécessaire aux festivités des villageois.</li>
          </ul>

          <h5>Article-7: </h5>
          <p>Le bureau de l'association, ainsi composé, est chargé au nom de l'association de :</p>
          <ul>
            <li>Représenter l'association auprès des pouvoirs publics.</li>
            <li>Conclure tout contrat, convention ou accord se rapportant à son objet.</li>
            <li>
              Acquérir, à titre gratuit ou contre paiement, des biens meubles ou immeubles pour les
              besoins activités de l'association telles que prévues par les statuts.
            </li>
            <li>
              Proposer à l'organe décisionnel toutes mesures susceptibles d'améliorer le système
              d'organisation et l'installation des différents organes de l'association.
            </li>
            <li>Apporter des modifications aux statuts et au règlement intérieur.</li>
            <li>Définir les attributions de chaque vice-président et de ses évaluateurs.</li>
            <li>
              Garantit l'application des statuts ainsi que des décisions des assemblées générales.
            </li>
            <li>Gestion du patrimoine de l'association.</li>
          </ul>

          <h5>Article-8: </h5>
          <p>
            L'association est gérée par des membres du bureau élus par l'AG pour une durée de 2 ans.
            Le comité est composé des membres du bureau, à savoir :
          </p>
          <ol>
            <li>Le président et deux vice-présidents</li>
            <li>Le trésorier et un trésorier adjoint</li>
            <li>Secrétaire et secrétaire adjoint</li>
            <li>Les huit suppléants</li>
          </ol>
          <ul>
            <li>
              Les membres du conseil d'administration se réunissent une fois par mois. Les décisions
              sont prises à la majorité. En cas d'égalité, voix prépondérante du Président.
            </li>
            <li>
              Les membres du bureau rendent compte une fois par an à l'assemblée générale de la
              situation générale et des comptes financiers de l'exercice. Un quitus est donné chaque
              année par l'assemblée générale après approbation de ses rapports.
            </li>
            <li>L'assemblée générale est convoquée 48 heures à l'avance par courrier.</li>
            <li>
              En cas d'urgence La convocation à l'assemblée générale peut être faite par
              sonorisation par l'intermédiaire de l'imam ou de son représentant
            </li>
          </ul>

          <h5>Article-9: </h5>
          <p>
            L'assemblée générale ordinaire se réunit une fois par mois. Elle délibère valablement au
            premier tour puisqu'aucun quorum n'est requis. Les décisions seront prises à la majorité
            simple, c'est-à-dire la moitié des voix exprimées plus une voix claire (pour ou contre)
            ; En cas d'égalité, la voix du Président est déterminante.
          </p>
        </Collapsible>

        <Collapsible title="CHAPITRE 3 : DISPOSITIONS FINANCIÈRES">
          <h5>Article-10: </h5>
          <p>
            Le montant des cotisations est fixé par l'assemblée générale. Les cotisations
            s'appliquent à tout chef de famille adulte. La cotisation peut être réglée soit par
            chèque à l'ordre de l'association, soit en espèces contre remise d'un reçu. Les cas
            sociaux sont exonérés de cotisations.
          </p>
          <h5>Article-11: </h5>
          <p>
            Est considéré comme cas social le chef de famille sans ressources proposé par le comité
            et soumis à l'approbation de l'assemblée générale du village.
          </p>
          <h5>Article-12: </h5>
          <p>
            Les ressources du village conformément à la réglementation en vigueur proviennent :{' '}
          </p>
          <ol>
            <li>Contributions</li>
            <li>Des dons</li>
            <li>Revenus liés à ses activités</li>
            <li>Subventions</li>
          </ol>

          <h5>Article-13: </h5>
          <p>
            Seule la personne à jour de ses cotisations bénéficiera des pierres tombales, sables,
            blocs de béton ainsi que des biens du village.
          </p>
          <h5>Article-14: </h5>
          <p>
            L'association dispose d'un compte bancaire. Tout déboursement de fonds doit être payé
            par chèque signé conjointement par le trésorier et le président.
          </p>
          <h5>Article-15: </h5>
          <p>
            Les comptes de l'association doivent être présentés sous la forme d'un état comprenant
            deux parties :
          </p>
          <ul>
            <li>
              Volet ressources : elles doivent être justifiées au moyen d'un récépissé refusé à
              chaque entrée de fonds.
            </li>
            <li>
              Rubrique dépenses : elles doivent être justifiées à chaque sortie de fonds par une
              pièce justificative (factures ou justificatif ; ordre de dépenses).
            </li>
          </ul>
        </Collapsible>

        <Collapsible title="CHAPITRE 4 : DISPOSITIONS DIVERSES">
          <h5>Article-16: </h5>
          <p>
            L'inventaire détaillé du patrimoine du village sera présenté au plus tard à la fin de
            chaque année. Les modalités d'utilisation et de location de ces actifs sont fixées en
            assemblée générale.
          </p>
          <ul>
            <li>
              En ce qui concerne les décès, la mise à disposition de ces biens est gratuite pour les
              villageois et même pour les citoyens extérieurs au village à titre exceptionnel.
            </li>
            <li>
              Les oliviers du village sont vendus aux enchères en début de saison lors d'une
              assemblée générale.
            </li>
            <li>
              Le nettoyage du cimetière se fera à partir du mois de juin ; le plus offrant remporte
              les travaux
            </li>
            <li>
              Le curage des fontaines publiques (sources du village) se fera en mai de chaque année
            </li>
          </ul>

          <h5>Article-17: </h5>
          <p>
            Toute personne souhaitant mettre sa maison à la disposition d'une personne extérieure au
            village doit en informer le comité villageois.
          </p>
          <h5>Article-18: </h5>
          <p>Toute personne ayant atteint l'âge de majorité chef de famille est tenu d'assister:</p>
          <ol>
            <li>L'assemblée générale du village</li>
            <li>Faire du bénévolat</li>
            <li>Aux funérailles</li>
            <li>Urgences</li>
            <li>Répondre à tout appel du comité</li>
          </ol>
        </Collapsible>

        <Collapsible title="CHAPITRE 5 : DISPOSITION DISCIPLINAIRE">
          <h5>Article-19: </h5>
          <p>
            Toute somme versée ou tout bien acquis est propriété du village. La démission ou
            l’exclusion ne donne droit à aucun remboursement.
          </p>
          <h5>Article-20: </h5>
          <p>
            Toute perturbation de la tranquillité publique du village ; l'intéressé sera rappelé à
            l'ordre en assemblée générale et paiera une amende, s'il récidive il sera traduit devant
            une commission de discipline, une fois décidé, une plainte sera déposée.
          </p>
          <ul>
            <li>
              Des poursuites judiciaires seront engagées pour les types d’infractions suivants :
            </li>
          </ul>
          <ol>
            <li>Empiétements sur les espaces publics</li>
            <li>feu de forêt</li>
            <li>Utilisation excessive des canalisations sur les fontaines publiques en été</li>
            <li>Le bruit nocturne perturbe la tranquillité publique</li>
            <li>Rejet des eaux usées ou des déchets dans les espaces publics</li>
            <li>Vols et dégradations des biens publics du village</li>
          </ol>

          <p>
            Toute personne extérieure au village causant des dommages ou troublant la tranquillité
            publique du village fera l'objet d'une plainte auprès des tribunaux compétents.
          </p>

          <h5>Article-21: </h5>
          <p>
            Tout membre du bureau qui, sans motif, n'aura pas assisté à cinq réunions consécutives,
            pourra être considéré comme démissionnaire.
          </p>
          <h5>Article-22: </h5>
          <p>
            Ce règlement a été adopté le , peut être sujet à modification pour autant que cela soit
            dans l'intérêt du village ; il doit être approuvé par l'assemblée générale.
          </p>
        </Collapsible>

        <Collapsible title="CONCLUSION:">
          <p>
            Le mythe fonctionne dans les sociétés comme le rêve chez l'individu. Comme lui, il
            possède les éléments du passé, il les transmet mais en même temps, il les agence en
            fonction du présent. Lorsqu'un traumatisme survient, le mythe, comme le rêve, ne cesse
            de le représenter, jusqu'à ce que son inscription dans l'histoire soit possible, jusqu'à
            ce que son contenu puisse être nommé, devenir mémoire du mythe kabyle, qui fonctionne
            comme un véritable mythe : il désigne origine et corpus de valeurs, elle imprègne
            l'inconscient et le conscient, elle circule dans la mémoire et dans le langage. Il
            établit le dynamisme vital d’une société.
          </p>
        </Collapsible>
      </div>
    </div>
  );
};

export default Reglement;
