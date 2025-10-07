export default {
  extend: '@apostrophecms/piece-type',
  options: {
    label: 'Folder',
    pluralLabel: 'Folders',
    alias: 'folder',
    quickCreate: false,
    shortcut: 'G,D',
    
    publicApiProjection: {
      title: 1,
      _id: 1,
      description: 1,
      _presentations: 1
    }
  },
  fields: {
    add: {
      description: {
        type: 'string',
        label: 'Description',
        textarea: true
      },
      _presentations: {
        type: 'relationship',
        label: 'Presentations',
        withType: 'presentation',
        max: 50
      }
    },
    group: {
      basics: {
        label: 'Informations',
        fields: ['title', 'description', '_presentations']
      }
    }
  },
  
  apiRoutes(self) {
    return {
      get: {
        async 'all-full'(req) {
          const folders = await self.find(req)
            .relationships(true)
            .toArray();
          
          const presentationModule = self.apos.modules.presentation;
          const slideModule = self.apos.modules.slide;
          
          const result = [];
          
          for (const folder of folders) {
            const presentations = [];
            
            if (folder._presentations && folder._presentations.length > 0) {
              for (const pres of folder._presentations) {
                const fullPres = await presentationModule.find(req, { _id: pres._id })
                  .relationships(true)
                  .toObject();
                
                if (fullPres) {
                  const slides = [];
                  
                  if (fullPres._slides && fullPres._slides.length > 0) {
                    for (const slide of fullPres._slides) {
                      const fullSlide = await slideModule.find(req, { _id: slide._id })
                        .toObject();
                      
                      if (fullSlide) {
                        // NOUVEAU : Parser le contenu pour garder la structure
                        const contenuStructure = [];
                        
                        if (fullSlide.contenu && fullSlide.contenu.items) {
                          for (const item of fullSlide.contenu.items) {
                            // Widget de texte
                            if (item.type === '@apostrophecms/rich-text' && item.content) {
                              const text = item.content.replace(/<[^>]*>/g, ' ').trim();
                              if (text) {
                                contenuStructure.push({
                                  type: 'text',
                                  content: text
                                });
                              }
                            }
                            
                            // Widget d'image
                            if (item.type === '@apostrophecms/image' && item._image && item._image.length > 0) {
                              const img = item._image[0];
                              contenuStructure.push({
                                type: 'image',
                                _id: img._id,
                                url: self.apos.attachment.url(img, { size: 'full' }),
                                thumbnail: self.apos.attachment.url(img, { size: 'one-third' }),
                                alt: img.alt || img.title || ''
                              });
                            }
                          }
                        }
                        
                        slides.push({
                          _id: fullSlide._id,
                          title: fullSlide.title,
                          contenu: contenuStructure,  // ← Maintenant c'est un tableau structuré
                          image: fullSlide.image ? {
                            _id: fullSlide.image._id,
                            _url: self.apos.attachment.url(fullSlide.image, { size: 'full' }),
                            thumbnail: self.apos.attachment.url(fullSlide.image, { size: 'one-third' })
                          } : null
                        });
                      }
                    }
                  }
                  
                  presentations.push({
                    _id: fullPres._id,
                    title: fullPres.title,
                    description: fullPres.description,
                    slides: slides
                  });
                }
              }
            }
            
            result.push({
              _id: folder._id,
              title: folder.title,
              description: folder.description,
              presentations: presentations
            });
          }
          
          return result;
        },
        
        async ':id/full'(req) {
          const folder = await self.find(req, { _id: req.params.id })
            .relationships(true)
            .toObject();
          
          if (!folder) {
            throw self.apos.error('notfound');
          }

          const presentationModule = self.apos.modules.presentation;
          const slideModule = self.apos.modules.slide;
          
          const presentations = [];
          
          if (folder._presentations && folder._presentations.length > 0) {
            for (const pres of folder._presentations) {
              const fullPres = await presentationModule.find(req, { _id: pres._id })
                .relationships(true)
                .toObject();
              
              if (fullPres) {
                const slides = [];
                
                if (fullPres._slides && fullPres._slides.length > 0) {
                  for (const slide of fullPres._slides) {
                    const fullSlide = await slideModule.find(req, { _id: slide._id })
                      .toObject();
                    
                    if (fullSlide) {
                      const contenuStructure = [];
                      
                      if (fullSlide.contenu && fullSlide.contenu.items) {
                        for (const item of fullSlide.contenu.items) {
                          if (item.type === '@apostrophecms/rich-text' && item.content) {
                            const text = item.content.replace(/<[^>]*>/g, ' ').trim();
                            if (text) {
                              contenuStructure.push({
                                type: 'text',
                                content: text
                              });
                            }
                          }
                          
                          if (item.type === '@apostrophecms/image' && item._image && item._image.length > 0) {
                            const img = item._image[0];
                            contenuStructure.push({
                              type: 'image',
                              _id: img._id,
                              url: self.apos.attachment.url(img, { size: 'full' }),
                              thumbnail: self.apos.attachment.url(img, { size: 'one-third' }),
                              alt: img.alt || img.title || ''
                            });
                          }
                        }
                      }
                      
                      slides.push({
                        _id: fullSlide._id,
                        title: fullSlide.title,
                        contenu: contenuStructure,
                        image: fullSlide.image ? {
                          _id: fullSlide.image._id,
                          _url: self.apos.attachment.url(fullSlide.image, { size: 'full' }),
                          thumbnail: self.apos.attachment.url(fullSlide.image, { size: 'one-third' })
                        } : null
                      });
                    }
                  }
                }
                
                presentations.push({
                  _id: fullPres._id,
                  title: fullPres.title,
                  description: fullPres.description,
                  slides: slides
                });
              }
            }
          }

          return {
            _id: folder._id,
            title: folder.title,
            description: folder.description,
            presentations: presentations
          };
        }
      }
    };
  }
};