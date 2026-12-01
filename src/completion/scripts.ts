const ZSH = `_stallion() {
  local -a lines entries
  local line value desc
  lines=("\${(@f)$(stallion __complete "\${(@)words[2,CURRENT]}" 2>/dev/null)}")
  for line in "\${lines[@]}"; do
    [[ -z "$line" ]] && continue
    value="\${line%%$'\\t'*}"
    desc=""
    [[ "$line" == *$'\\t'* ]] && desc="\${line#*$'\\t'}"
    value="\${value//:/\\\\:}"
    entries+=("\${value}\${desc:+:$desc}")
  done
  if (( \${#entries} )); then
    _describe 'stallion' entries
  else
    _files
  fi
}
(( $+functions[compdef] )) || { autoload -Uz compinit && compinit }
compdef _stallion stallion
`;

const BASH = `_stallion() {
  local w=("\${COMP_WORDS[@]:1:COMP_CWORD}")
  local IFS=$'\\n'
  COMPREPLY=( $(stallion __complete "\${w[@]}" 2>/dev/null | cut -f1) )
}
complete -o default -F _stallion stallion
`;

export function completionScript(shell: "zsh" | "bash"): string {
  return shell === "zsh" ? ZSH : BASH;
}
