<template>
  <q-page padding>
    <div class="q-pa-md">
      <div class="q-gutter-y-md">
        <!-- // Tabs definition section -->
        <q-tabs
          v-model="tab"
          dense
          class="bg-primary text-white shadow-2 q-tab__label2"
          align="justify"
          narrow-indicator
          style="border-radius: 5px"
          inline-label
        >
          <q-tab name="contacts">Azure Contacts</q-tab>
        </q-tabs>

        <q-separator />

        <!-- // Tabs' Panels section -->
        <q-tab-panels v-model="tab" animated keep-alive>
          <q-tab-panel name="contacts">
            <!-- <p>Grid and Filter UI component here</p> -->
            <!-- Grid and Filter UI component here -->
            <GTMContactsComponent />
          </q-tab-panel>
        </q-tab-panels>
      </div>
    </div>
  </q-page>
</template>

<script>
import GTMContactsComponent from "src/components/GTM/GTMContactsComponent.vue";

export default {
  data() {
    return {
      tab: "contacts",
    };
  },
  components: {
    GTMContactsComponent,
  },
};
</script>
