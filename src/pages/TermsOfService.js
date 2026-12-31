import React from 'react';
import { Link } from 'react-router-dom';

const TermsOfService = () => {
  return (
    <div className="privacy-container">
      <h2>Conditions d'utilisation de taslent.org</h2>

      <p>
        <strong>1. Acceptation des conditions </strong>
        En accédant au site taslent.org ou en l'utilisant, vous acceptez de respecter les présentes
        conditions d'utilisation et d'être lié par celles-ci. Si vous n'acceptez pas ces conditions,
        veuillez ne pas utiliser le site.
      </p>

      <p>
        <strong>2. Utilisation du site </strong>
        a. Vous devez avoir au moins 13 ans pour utiliser ce site. <br />
        b. Vous êtes responsable de la confidentialité de votre compte et de votre mot de passe.{' '}
        <br />
        c. Vous vous engagez à fournir des informations exactes, à jour et complètes lors de
        l'inscription.
      </p>

      <p>
        <strong>3. Conduite de l'utilisateur </strong>
        a. Vous vous engagez à ne pas utiliser le site à des fins illégales et à ne pas vous livrer
        à des activités qui porteraient atteinte aux droits d'autrui. <br />
        b. Vous ne tenterez pas d'obtenir un accès non autorisé à une partie ou à une fonctionnalité
        du site.
      </p>

      <p>
        <strong>4. Propriété intellectuelle </strong>
        a. Tout le contenu de taslent.org, y compris les textes, graphismes, logos, images et
        logiciels, est la propriété de taslent.org et est protégé par les lois sur le droit
        d'auteur. <br />
        b. Vous ne pouvez pas reproduire ou distribuer ce contenu, ni créer d'œuvres dérivées à
        partir de celui-ci, sans autorisation explicite.
      </p>

      <p>
        <strong>5. Politique de confidentialité </strong>
        Votre utilisation de taslent.org est également régie par notre politique de confidentialité,
        que vous pouvez consulter <Link to="/privacy">ici</Link>.
      </p>

      <p>
        <strong>6. Limitation de responsabilité </strong>
        a. taslent.org est fourni « en l'état » et « selon disponibilité ». Nous ne garantissons pas
        un fonctionnement ininterrompu, sécurisé ou exempt d'erreurs du site. <br />
        b. taslent.org n'est pas responsable des dommages directs, indirects, accessoires,
        consécutifs ou punitifs résultant de votre utilisation du site ou de l'impossibilité de
        l'utiliser.
      </p>

      <p>
        <strong>7. Modifications des conditions d'utilisation </strong>
        a. taslent.org se réserve le droit de mettre à jour ou de modifier les présentes conditions
        d'utilisation à tout moment et sans préavis. <br />
        b. En continuant à utiliser le site après de telles modifications, vous acceptez ces
        modifications.
      </p>
    </div>
  );
};

export default TermsOfService;
