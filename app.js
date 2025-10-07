import apostrophe from 'apostrophe';

apostrophe({
  root: import.meta,
  shortName: 'apos-app',
  modules: {
    // Database connection: prefer environment-provided URI (production),
    // otherwise default to the local MongoDB used during development.
    '@apostrophecms/db': {
      options: {
        uri: 'mongodb://mongo:sbVOijlcowCaARYUBroUneYcCWvvzVXb@mongodb.railway.internal:27017'
      }
    },
    '@apostrophecms/admin-bar': {
      options: {
        groups: [
          {
            label: 'Gestion des contenus',
            items: [
              'folder',
              'presentation',
              'slide'
            ]
          }
        ]
      }
    },

    // CONFIGURATION DE L'API REST
    '@apostrophecms/express': {
      options: {
        apiKeys: {
          // Votre clé API - changez-la pour quelque chose de sécurisé
          'secret': {
            role: 'guest' // ou 'admin' pour plus de permissions
          }
        }
      }
    },

    '@apostrophecms/rich-text-widget': {
      options: {
        className: 'bp-rich-text'
      }
    },
    '@apostrophecms/image-widget': {
      options: {
        className: 'bp-image-widget'
      }
    },
    '@apostrophecms/video-widget': {
      options: {
        className: 'bp-video-widget'
      }
    },
    // `asset` supports the project's build for client-side assets.
    asset: {},
    // use vite for asset bundling and hot module reloading
    '@apostrophecms/vite': {},
    // The project's first custom page type.
    'default-page': {},
    'folder': {},
    'presentation': {},
    'slide': {},
    'homes-page': {}
  }
});
