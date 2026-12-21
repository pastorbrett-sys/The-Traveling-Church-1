if (new URLSearchParams(location.search).has("stage")) {
  void import("./stage");
} else {
  void import("./player");
}
