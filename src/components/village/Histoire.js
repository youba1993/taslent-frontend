import React from 'react';
import './Histoire.css';

/** Presentation and history of the village. */
const Histoire = () => {
  return (
    <article id="presentation-section" className="histoire">
      <h1>Présentation du Village</h1>
      <div className="h-content">
        <p>
          Taslent g’Illoulen est un village situé à 7 km d’Akbou et situé sur la rive ouest de la
          rivière Soummam au pied de la chaîne montagneuse du Djurdjura. Il s'élève à 870 mètres
          d'altitude et est entouré des villages d'El Mechta et Ath-Sellam à l'ouest, Iamouren,
          Tighilt et Ath-Ammar-Ouzeggan au nord, Tazaghart à l'est et Ighram au sud. Anciennement
          connu sous le nom d’Aguni n’Teslent, il tire son nom d’un arbre centenaire, le frêne
          (aslen, taslent), répandu sur son territoire.
        </p>

        <p>
          Abritant 3 200 habitants et située sur des terres montagneuses peu propices à
          l'agriculture, Taslent tire néanmoins sa richesse de la production d'olives. En effet,
          l'olivier occupe la quasi-totalité de sa superficie d'environ 5 km².
        </p>

        <p>
          Sa première fontaine (Thala Ouathman) a été construite au XIe siècle et aurait eu un bec
          en or massif. Ses lois ancestrales ont été consignées par Hanoteau et Letourneux dans la
          Revue Africaine en 1859 (le Kanoun du village Taslent).
        </p>

        <p>
          Avec plus de 80 martyrs, Taslent a écrit son nom en or pendant la révolution, notamment
          avec les visites répétées du colonel Amirouche qui s'y sentait en sécurité, cité par
          toutes les biographies de ce grand héros de la guerre d'indépendance.
        </p>

        <p>
          Connue depuis le XVe siècle pour avoir abrité la Zaouia « Aboudhaoudh », qui en faisait le
          Djbel ennour (La Montagne de Lumière. Adhrar n'Tafath), elle était indépendante des
          branches qui existaient simultanément avec elle, comme la Rahmania et le Soufisme.
        </p>

        <p>
          En plus des programmes purement religieux, on y enseignait des disciplines scientifiques
          telles que l'astronomie, la rhétorique et le calcul. Les calendriers berbère, agricole et
          musulman y étaient calculés avec précision.
        </p>

        <p>
          Parmi ses illustres élèves figuraient Cheikh Belkacem, fondateur de la zaouïa El Hammel à
          Biskra, et Lmahdi Mechehed, secrétaire d'Ahmed Bey de Constantine et fondateur de la
          Bibliothèque privée de manuscrits du Maghreb à Ath-Ourtiran.
        </p>
      </div>
    </article>
  );
};

export default Histoire;
