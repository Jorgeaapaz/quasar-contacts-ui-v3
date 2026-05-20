export default {
  setGTMContacts: (state, payload) => {
    if (payload != undefined) {
      state.GTMContacts = payload;
    } else {
      state.GTMContacts = [];
    }
  },
  setGTMContactsCount: (state, payload) => {
    if (payload != undefined) {
      state.GTMContactsCount = payload;
    } else {
      state.GTMContactsCount = 0;
    }
  },
};
