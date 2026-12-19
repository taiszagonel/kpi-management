import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { Botao } from './botao'
import { useDevolverFoco } from './use-devolver-foco'

type PropsDialogoConfirmacao = {
  aberto: boolean
  aoMudarAberto: (aberto: boolean) => void
  titulo: string
  descricao: string
  rotuloConfirmar: string
  aoConfirmar: () => void
}

/** Confirmação de ação destrutiva. O foco inicia em "Cancelar"; Esc cancela. */
export function DialogoConfirmacao({ aberto, aoMudarAberto, titulo, descricao, rotuloConfirmar, aoConfirmar }: PropsDialogoConfirmacao) {
  const foco = useDevolverFoco()
  return (
    <AlertDialog open={aberto} onOpenChange={aoMudarAberto}>
      <AlertDialogContent {...foco} className="rounded-painel">
        <AlertDialogHeader>
          <AlertDialogTitle className="text-titulo-secao">{titulo}</AlertDialogTitle>
          <AlertDialogDescription className="text-corpo">{descricao}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel asChild><Botao variante="fantasma">Cancelar</Botao></AlertDialogCancel>
          <AlertDialogAction asChild><Botao variante="destrutivo" onClick={aoConfirmar}>{rotuloConfirmar}</Botao></AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
