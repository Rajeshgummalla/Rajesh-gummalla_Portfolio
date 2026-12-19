const Contact = require('../schemas/ContactSchema');

const saveContactMessage = async (contactData) => {
  const contact = new Contact(contactData);
  return await contact.save();
};

module.exports = {
  saveContactMessage,
};
