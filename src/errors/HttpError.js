class HttpError extends Error {
  constructor(status, message) {
    super(message); // Chama o construtor da classe Error
    this.status = status; // Define o código de status HTTP
    this.name = this.constructor.name; // Nome da classe
  }
}

module.exports = HttpError;
