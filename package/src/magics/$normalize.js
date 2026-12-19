const $normalize = () => {
   return (subject) =>
      subject
         .toLowerCase()
         .normalize('NFD')
         .replace(/[\u0300-\u036f]/g, '')
         .replace(/[^a-z0-9 ]/g, ' ')
}

export default $normalize
