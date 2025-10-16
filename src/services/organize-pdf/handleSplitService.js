const handleSplitService = async (formData) => {
  try {
    const response = await fetch("/api/organize-pdf/split-pdf", {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {

      const errorData = await response.json();
      throw new Error(errorData.error || "Failed to split the PDF.");
    }

    const blob = await response.blob();

    const url = window.URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "split_files.zip";
    document.body.appendChild(a);
    a.click(); 
    a.remove();
    window.URL.revokeObjectURL(url);
    
    return { success: true };

  } catch (error) {
    console.error("Error during PDF split:", error);
    throw error;
  }
};

export default handleSplitService;