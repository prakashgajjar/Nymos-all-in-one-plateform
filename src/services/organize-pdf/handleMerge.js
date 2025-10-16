const handleMerge = async (formData) => {
  try {
    const res = await fetch("/api/organize-pdf/merge-pdf", {
      method: "POST",
      body: formData,
    });

    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      throw new Error(errorData?.message || "Failed to merge PDF");
    }

    const blob = await res.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "merged.pdf";
    a.click();
    window.URL.revokeObjectURL(url);

    return true;
  } catch (error) {
    console.error(error);
    alert(error.message);
    return false;
  }
};

export default handleMerge;
