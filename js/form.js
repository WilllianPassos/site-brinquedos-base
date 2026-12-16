/* Validação progressiva do formulário. Formcarry processa o envio no endpoint da conta. */
export function initQuoteForm() {
  const form = document.querySelector("[data-quote-form]");
  const status = document.querySelector("[data-form-status]");
  if (!form || !status) return;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    status.textContent = "";

    if (!form.reportValidity()) return;
    if (form.querySelector('[name="_gotcha"]').value.trim()) return;

    const endpoint = form.getAttribute("action");
    if (!endpoint || endpoint.includes("COLOQUE_SEU_ENDPOINT")) {
      status.textContent = "Configure o endereço do seu formulário Formcarry antes de testar o envio.";
      return;
    }

    const submitButton = form.querySelector('button[type="submit"]');
    submitButton.disabled = true;
    submitButton.setAttribute("aria-busy", "true");
    status.textContent = "Enviando sua solicitação...";

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" }
      });
      if (!response.ok) throw new Error("Falha no envio");
      form.reset();
      status.textContent = "Solicitação enviada! Obrigado pelo contato.";
    } catch {
      status.textContent = "Não foi possível enviar agora. Tente novamente ou entre em contato por outro canal.";
    } finally {
      submitButton.disabled = false;
      submitButton.removeAttribute("aria-busy");
    }
  });
}
