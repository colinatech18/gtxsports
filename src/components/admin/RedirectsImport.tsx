"use client";

import { Button, toast } from "@payloadcms/ui";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";

type Action = "create" | "update" | "skip" | "error";

type Item = {
  row: number;
  source: string;
  target?: string;
  action: Action;
  message?: string;
};

type Report = {
  dryRun: boolean;
  total: number;
  groupName?: string;
  groupsCreated: number;
  created: number;
  updated: number;
  skipped: number;
  errors: { row: number; source?: string; message: string }[];
  items: Item[];
  itemsTruncated: boolean;
};

const ENDPOINT = "/api/internal/redirects";

const ACTION_LABEL: Record<Action, string> = {
  create: "Criar",
  update: "Atualizar",
  skip: "Ignorar",
  error: "Erro",
};

const todayLabel = () => new Date().toLocaleDateString("pt-BR");

const box: React.CSSProperties = {
  border: "1px solid var(--theme-elevation-150)",
  borderRadius: 4,
  background: "var(--theme-elevation-50)",
  padding: "var(--base)",
  marginBottom: "var(--base)",
};

const field: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: 4,
  fontSize: 13,
};

const input: React.CSSProperties = {
  padding: "8px 10px",
  border: "1px solid var(--theme-elevation-150)",
  borderRadius: 4,
  background: "var(--theme-input-bg)",
  color: "var(--theme-text)",
  font: "inherit",
};

export function RedirectsImport() {
  const router = useRouter();
  const fileRef = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [duplicates, setDuplicates] = useState("update");
  const [groupName, setGroupName] = useState(`Importação ${todayLabel()}`);
  const [useGroup, setUseGroup] = useState(true);
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState<Report | null>(null);

  const reset = () => {
    setFile(null);
    setReport(null);
    if (fileRef.current) fileRef.current.value = "";
  };

  const send = async (dryRun: boolean) => {
    if (!file) return;
    setLoading(true);
    try {
      const params = new URLSearchParams({ duplicates });
      if (dryRun) params.set("dryRun", "1");
      if (useGroup && groupName.trim()) {
        params.set("groupName", groupName.trim());
      }
      const body = new FormData();
      body.set("file", file);
      const res = await fetch(`${ENDPOINT}/import/?${params}`, {
        method: "POST",
        body,
        credentials: "same-origin",
      });
      const json = (await res.json().catch(() => ({}))) as {
        report?: Report;
        error?: string;
      };
      if (!res.ok || !json.report) {
        toast.error(json.error ?? "Falha ao importar o arquivo");
        return;
      }
      setReport(json.report);
      if (!dryRun) {
        const r = json.report;
        toast.success(
          `Importação concluída: ${r.created} criados, ${r.updated} atualizados, ${r.skipped} ignorados.`,
        );
        router.refresh();
      }
    } catch {
      toast.error("Falha de rede ao importar o arquivo");
    } finally {
      setLoading(false);
    }
  };

  const downloadTemplate = async () => {
    const res = await fetch(`${ENDPOINT}/template/`, {
      credentials: "same-origin",
    });
    if (!res.ok) {
      toast.error("Falha ao baixar o modelo");
      return;
    }
    const url = URL.createObjectURL(await res.blob());
    const a = document.createElement("a");
    a.href = url;
    a.download = "modelo-importacao-redirects.xlsx";
    a.click();
    URL.revokeObjectURL(url);
  };

  const isPreview = report?.dryRun === true;
  const hasValid = !!report && report.created + report.updated > 0;

  return (
    <div style={box}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 16,
        }}
      >
        <div>
          <strong>Importação em massa</strong>
          <div style={{ fontSize: 13, opacity: 0.75 }}>
            Envie uma planilha (.xlsx, .csv) com as colunas “URL” e “URL para
            redirecionar”. Todos os redirects são criados como 301.
          </div>
        </div>
        <Button
          buttonStyle="secondary"
          size="medium"
          type="button"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Fechar" : "Importar planilha"}
        </Button>
      </div>

      {open && (
        <div style={{ marginTop: "var(--base)" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: 16,
              alignItems: "end",
            }}
          >
            <label style={field}>
              Arquivo
              <input
                ref={fileRef}
                type="file"
                accept=".xlsx,.csv,.json,.htaccess,.txt"
                style={input}
                onChange={(e) => {
                  setFile(e.target.files?.[0] ?? null);
                  setReport(null);
                }}
              />
            </label>
            <label style={field}>
              Se a origem já existir
              <select
                value={duplicates}
                style={input}
                onChange={(e) => {
                  setDuplicates(e.target.value);
                  setReport(null);
                }}
              >
                <option value="update">Atualizar o redirect existente</option>
                <option value="skip">Ignorar a linha</option>
                <option value="error">Marcar como erro</option>
              </select>
            </label>
            <label style={field}>
              <span>
                <input
                  type="checkbox"
                  checked={useGroup}
                  onChange={(e) => {
                    setUseGroup(e.target.checked);
                    setReport(null);
                  }}
                />{" "}
                Agrupar em um grupo novo
              </span>
              <input
                type="text"
                value={groupName}
                disabled={!useGroup}
                style={input}
                onChange={(e) => {
                  setGroupName(e.target.value);
                  setReport(null);
                }}
              />
            </label>
          </div>

          <div
            style={{
              display: "flex",
              gap: 12,
              marginTop: 16,
              flexWrap: "wrap",
            }}
          >
            <Button
              buttonStyle="primary"
              size="medium"
              type="button"
              disabled={!file || loading}
              onClick={() => send(true)}
            >
              {loading ? "Processando…" : "Analisar arquivo"}
            </Button>
            {isPreview && (
              <Button
                buttonStyle="primary"
                size="medium"
                type="button"
                disabled={!hasValid || loading}
                onClick={() => send(false)}
              >
                {`Confirmar importação (${report.created + report.updated})`}
              </Button>
            )}
            <Button
              buttonStyle="secondary"
              size="medium"
              type="button"
              onClick={downloadTemplate}
            >
              Baixar planilha modelo
            </Button>
            {(file || report) && (
              <Button
                buttonStyle="subtle"
                size="medium"
                type="button"
                onClick={reset}
              >
                Limpar
              </Button>
            )}
          </div>

          {report && <ReportView report={report} />}
        </div>
      )}
    </div>
  );
}

function ReportView({ report }: { report: Report }) {
  const stats: [string, number][] = [
    ["Linhas", report.total],
    ["Criar", report.created],
    ["Atualizar", report.updated],
    ["Ignoradas", report.skipped - report.errors.length],
    ["Erros", report.errors.length],
  ];
  return (
    <div style={{ marginTop: 20 }}>
      <strong>
        {report.dryRun
          ? "Prévia (nada foi gravado ainda)"
          : "Resultado da importação"}
      </strong>
      <div
        style={{ display: "flex", gap: 24, margin: "8px 0", flexWrap: "wrap" }}
      >
        {stats.map(([label, value]) => (
          <div key={label}>
            <div style={{ fontSize: 22, fontWeight: 600 }}>{value}</div>
            <div style={{ fontSize: 12, opacity: 0.75 }}>{label}</div>
          </div>
        ))}
      </div>
      <div
        style={{
          maxHeight: 360,
          overflow: "auto",
          border: "1px solid var(--theme-elevation-150)",
          borderRadius: 4,
        }}
      >
        <table
          style={{ width: "100%", fontSize: 12, borderCollapse: "collapse" }}
        >
          <thead>
            <tr style={{ textAlign: "left", position: "sticky", top: 0 }}>
              {["Linha", "Ação", "Origem", "Destino", "Observação"].map((h) => (
                <th
                  key={h}
                  style={{
                    padding: "6px 8px",
                    background: "var(--theme-elevation-100)",
                  }}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {report.items.map((item) => (
              <tr
                key={`${item.row}-${item.source}`}
                style={{
                  borderTop: "1px solid var(--theme-elevation-100)",
                  color:
                    item.action === "error"
                      ? "var(--theme-error-500)"
                      : undefined,
                }}
              >
                <td style={{ padding: "4px 8px" }}>{item.row}</td>
                <td style={{ padding: "4px 8px" }}>
                  {ACTION_LABEL[item.action]}
                </td>
                <td style={{ padding: "4px 8px", wordBreak: "break-all" }}>
                  {item.source}
                </td>
                <td style={{ padding: "4px 8px", wordBreak: "break-all" }}>
                  {item.target ?? "—"}
                </td>
                <td style={{ padding: "4px 8px" }}>{item.message ?? ""}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {report.itemsTruncated && (
        <div style={{ fontSize: 12, opacity: 0.75, marginTop: 6 }}>
          Mostrando só as primeiras {report.items.length} linhas.
        </div>
      )}
    </div>
  );
}
