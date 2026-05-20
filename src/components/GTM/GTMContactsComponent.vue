<template>
  <div class="row justify-center">
    <!-- // Filter UI Elements section -->
    <div class="col-12 q-mt-sm">
      <q-card>
        <q-card-section class="bg-primary text-white q-pa-xs">
          <div class="CardTitle">Search Criteria</div>
          <div class="text-subtitle2">
            Please fill in any of the fields for your search. A % can be used as
            a wildcard to expand your search criteria.
          </div>
        </q-card-section>
        <!-- // Search Criteria section -->
        <q-form @submit.prevent="SearchAction" @reset="resetSearch">
          <!-- Input elements declaration here -->
          <q-card-section>
            <div class="row">
              <div class="col-12">
                <div class="row">
                  <q-input
                    clearable
                    dense
                    class="col-6 col-sm-4 q-pa-sm"
                    input-debounce="0"
                    label="Id"
                    bottom-slots
                    v-model="searchCritrea.CONTACT_ID"
                  >
                    <template v-slot:hint></template>
                  </q-input>
                  <q-input
                    clearable
                    dense
                    class="col-6 col-sm-4 q-pa-sm"
                    input-debounce="0"
                    label="Plant"
                    bottom-slots
                    v-model="searchCritrea.PLANT"
                  >
                    <template v-slot:hint></template>
                  </q-input>
                  <q-input
                    clearable
                    dense
                    class="col-6 col-sm-4 q-pa-sm"
                    input-debounce="0"
                    label="Location"
                    bottom-slots
                    v-model="searchCritrea.LOCATION"
                  >
                    <template v-slot:hint></template>
                  </q-input>
                  <q-input
                    clearable
                    dense
                    class="col-6 col-sm-4 q-pa-sm"
                    input-debounce="0"
                    label="Function"
                    bottom-slots
                    v-model="searchCritrea.FUNCTION"
                  >
                    <template v-slot:hint></template>
                  </q-input>
                  <q-input
                    clearable
                    dense
                    class="col-6 col-sm-4 q-pa-sm"
                    input-debounce="0"
                    label="Contact"
                    bottom-slots
                    v-model="searchCritrea.CONTACT"
                  >
                    <template v-slot:hint></template>
                  </q-input>
                  <q-input
                    clearable
                    dense
                    class="col-6 col-sm-4 q-pa-sm"
                    input-debounce="0"
                    label="Phone"
                    bottom-slots
                    v-model="searchCritrea.PHONE_WORK"
                  >
                    <template v-slot:hint></template>
                  </q-input>
                  <q-input
                    clearable
                    dense
                    class="col-6 col-sm-4 q-pa-sm"
                    input-debounce="0"
                    label="Email"
                    bottom-slots
                    v-model="searchCritrea.EMAIL"
                  >
                    <template v-slot:hint></template>
                  </q-input>
                </div>
              </div>
            </div>
          </q-card-section>
          <!-- Form action buttons here -->
          <q-card-actions
            class="bg-grey-3"
            style="border-radius: 5px"
            align="center"
          >
            <div class="row">
              <q-btn
                push
                no-caps
                color="white"
                class="text-black q-ma-xs"
                type="reset"
              >
                Reset
              </q-btn>
              <q-btn
                push
                class="q-ma-xs"
                no-caps
                color="secondary"
                type="submit"
                icon-right="search"
                dense
              >
                Search
              </q-btn>
            </div>
          </q-card-actions>
        </q-form>
      </q-card>
    </div>

    <!-- // Grid and Export button section -->
    <div class="col-12 q-mt-sm">
      <q-card class="">
        <!-- // Grid section -->
        <q-card-section>
          <q-table
            dense
            :rows="GTMContacts"
            :columns="columns"
            row-key="CONTACT_ID"
            :loading="loading"
            v-model:pagination="pagination"
            :rows-per-page-options="[2, 5, 10, 20, 30, 40, 50]"
            style="max-height: 620px"
            @request="onRequest"
          >
            <!-- // Format Table Headers Template -->
            <template v-slot:header="props">
              <q-tr class="myStickyHeader bg-dark text-white">
                <q-th
                  class="text-center"
                  v-for="col in props.cols"
                  :key="col.name"
                  :props="props"
                  auto-width
                >
                  {{ col.label }}
                </q-th>
              </q-tr>
            </template>

            <!-- // Format Table Rows Template -->
            <template v-slot:body="props">
              <q-tr class="bg-orange">
                <q-td v-for="col in props.cols" :key="col.name" :props="props">
                  {{ col.value }}
                </q-td>
              </q-tr>
            </template>

            <!-- // Format Loading animation Template -->
            <template #loading>
              <q-inner-loading showing color="secondary" style="z-index: 2" />
            </template>
          </q-table>
        </q-card-section>

        <!-- // Export button section -->
        <div class="row">
          <q-space />
          <q-btn
            class="q-ma-sm"
            push
            icon="description"
            label="Export to Excel"
            no-caps
            color="secondary"
            :loading="loading"
            :disable="loading"
            @click="HandleExport"
          >
            <template v-slot:loading>
              <q-spinner-gears />
            </template>
          </q-btn>
        </div>
      </q-card>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapActions } from "vuex";

export default {
  data() {
    return {
      loading: false,
      pagination: {
        sortBy: "",
        descending: false,
        page: 1,
        rowsPerPage: 5,
        rowsNumber: 50,
      },
      columns: [
        {
          align: "center",
          name: "CONTACT_ID",
          label: "Id",
          field: "CONTACT_ID",
          sortable: true,
        },
        {
          align: "center",
          name: "PLANT",
          label: "Plant",
          field: "PLANT",
          sortable: true,
        },
        {
          align: "center",
          name: "LOCATION",
          label: "Location",
          field: "LOCATION",
          sortable: true,
        },
        {
          align: "center",
          name: "FUNCTION",
          label: "Function",
          field: "FUNCTION",
          sortable: true,
        },
        {
          align: "center",
          name: "CONTACT",
          label: "Contact Name",
          field: "CONTACT",
          sortable: true,
        },
        {
          align: "center",
          name: "PHONE_WORK",
          label: "Phone",
          field: "PHONE_WORK",
          sortable: true,
        },
        {
          align: "center",
          name: "EMAIL",
          label: "Email",
          field: "EMAIL",
          sortable: true,
        },
      ],
      searchCritrea: {
        CONTACT_ID: "",
        PLANT: "",
        LOCATION: "",
        FUNCTION: "",
        CONTACT: "",
        PHONE_WORK: "",
        EMAIL: "",
        EXPORT_COLUMNS: "",
      },
    };
  },
  computed: {
    ...mapGetters("gtm", ["GTMContacts", "GTMContactsCount"]),
  },
  methods: {
    ...mapActions("gtm", ["getContacts", "exportContacts"]),
    async SearchAction() {
      this.loading = true;

      // Compose Search Info Object using spread operator
      const initialRow = 0;
      const searchInfo = await {
        ...this.pagination,
        initialRow,
        ...this.searchCritrea,
      };

      // Call store action to retrieve contacts
      await this.getContacts(searchInfo);
      this.pagination.rowsNumber = this.GTMContactsCount;
      this.loading = false;
    },
    async onRequest(props) {
      this.loading = true;

      const { page, rowsPerPage, sortBy, descending } = props.pagination;
      const initialRow = (page - 1) * rowsPerPage;

      this.pagination.page = page;
      this.pagination.rowsPerPage = rowsPerPage;
      this.pagination.sortBy = sortBy == null ? "" : sortBy;
      this.pagination.descending = descending;

      // Compose the search criteria
      const searchInfo = await {
        ...this.pagination,
        initialRow,
        ...this.searchCritrea,
      };

      // Call store action to retrieve contacts
      await this.getContacts(searchInfo);
      this.pagination.rowsNumber = this.GTMContactsCount;
      this.loading = false;
    },
    async HandleExport() {
      this.loading = true;

      this.searchCritrea.EXPORT_COLUMNS = await JSON.stringify(
        this.columns.map((obj) => ({ label: obj.label, field: obj.field }))
      );
      await this.exportContacts(this.searchCritrea);
      this.loading = false;
    },
    resetSearch() {
      this.searchCritrea = {
        CONTACT_ID: "",
        PLANT: "",
        LOCATION: "",
        FUNCTION: "",
        CONTACT: "",
        PHONE_WORK: "",
        EMAIL: "",
      };
    },
  },
  async mounted() {
    // this.$q.loading.show();
    // Call store action to retrieve contacts
    await this.SearchAction();
    // this.$q.loading.hide();
  },
};
</script>

<style>
.myStickyHeader {
  position: sticky;
  top: 0;
  z-index: 1;
}
</style>
