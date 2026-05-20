import axios from "axios";

export default {
  async getContacts({ commit }, model) {
    try {
      const res = await axios.post(
        "http://localhost/ContactsAPI/api/Contacts/GetContacts",
        model
      );
      commit("setGTMContacts", res.data.contacts);
      commit("setGTMContactsCount", res.data.count);
    } catch (error) {}
  },
  async exportContacts({ commit }, model) {
    try {
      await axios({
        url: "http://localhost/ContactsAPI/api/Contacts/ExportContacts",
        method: "POST",
        data: model,
        responseType: "blob",
      }).then((response) => {
        const url = window.URL.createObjectURL(new Blob([response.data]));
        const link = document.createElement("a");
        link.href = url;
        link.setAttribute("download", "Azure Contacts.xlsx");
        document.body.appendChild(link);
        link.click();
      });
    } catch (error) {
      return error.message;
    }
  },
};
