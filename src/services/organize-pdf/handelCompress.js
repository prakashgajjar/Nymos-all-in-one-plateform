const handleCompressService = async (formData) => {
  try {
    const res = await fetch("/api/organize-pdf/compress-pdf", {
      method: "POST",
      body: formData,
    });

    if (!res.ok) {
      const errorText = await res.text();
      throw new Error(errorText || "Failed to compress PDF.");
    }

    const blob = await res.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "compressed.pdf";
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.URL.revokeObjectURL(url);

    return { success: true };
  } catch (error) {
    console.error("Error compressing PDF:", error);
    throw error;
  }
};

export default handleCompressService;
