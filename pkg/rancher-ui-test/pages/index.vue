<template>
  <div>
    <h1>Meine Golang Webapp</h1>
    <iframe :src="proxyUrl" width="100%" height="600px" frameborder="0"></iframe>
  </div>
</template>

<script>
export default {
  computed: {
    proxyUrl() {
      const clusterId = this.$route.params.cluster || 'local';  // Hole Cluster-ID aus Route (für cluster-spezifisch)
      const namespace = 'mku';  // Dein Namespace
      const serviceName = 'test';  // Dein Service-Name
      const port = '8080';  // Dein Service-Port
      const rancherBase = window.location.origin;  // Rancher-URL (dynamisch)
    console.log(`${rancherBase}/k8s/clusters/${clusterId}/api/v1/namespaces/${namespace}/services/http:${serviceName}:${port}/proxy/`)
      return `${rancherBase}/k8s/clusters/local/api/v1/namespaces/${namespace}/services/http:${serviceName}:${port}/proxy/`;
      //https://raspberrypi.fritz.box/api/v1/namespaces/mku/services/http:test:8080/proxy/
    }
  }
};
</script>



