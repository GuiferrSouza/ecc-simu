// General utilities

// Shortcut for document.getElementById
const $ = id => document.getElementById(id);

// Formats a number in pt-BR style with a fixed number of decimal places
const fmt = (n, d = 1) => n.toLocaleString('pt-BR', {
  minimumFractionDigits: d,
  maximumFractionDigits: d
});
