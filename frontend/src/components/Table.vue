<template>
  <table class="custom-table">
    <thead>
      <tr>
        <th v-for="col in columns" :key="col">{{ col }}</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="(row, index) in data" :key="index">
        <td v-for="col in columns" :key="col">{{ row[col.toLowerCase()] }}</td>
      </tr>
    </tbody>
  </table>
</template>

<script>
export default {
  name: 'Table',
  props: {
    data: { type: Array, required: true },
    columns: { type: Array, required: true }
  }
}
</script>

<style scoped>
.custom-table {
  width: 100%;
  border-collapse: collapse;
  margin-bottom: 20px;
}

.custom-table th, .custom-table td {
  border: 1px solid #444;
  padding: 8px;
  text-align: left;
}

.custom-table th {
  background-color: #141b5a;
  color: white;
}

.custom-table td {
  background-color: #1f2a7a;
  color: white;
}
</style>
