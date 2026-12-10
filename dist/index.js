"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.name = void 0;
exports.apply = apply;
const node_child_process_1 = require("node:child_process");
exports.name = 'zig-oracle';
function apply(ctx, rawConfig = {}) {
    const zigBinary = rawConfig.zigBinary ?? 'zig';
    ctx.emit('dsh/register-tool', {
        name: 'zig_verify_oom',
        description: 'Compile and run Zig 0.14 test harness with OOM leak sweep, returning composite J score [0.0-1.0]',
        parameters: {
            type: 'object',
            properties: {
                workspaceDir: { type: 'string', description: 'Directory containing spec_harness.zig and solution.zig' },
            },
            required: ['workspaceDir'],
        },
        execute: async ({ workspaceDir }) => {
            try {
                (0, node_child_process_1.execFileSync)(zigBinary, ['test', 'spec_harness.zig', '--test-no-exec'], {
                    cwd: workspaceDir,
                    stdio: 'pipe',
                });
            }
            catch (e) {
                return { J: 0.0, stage: 'compile_fail', stderr: String(e.stderr || e.message).slice(0, 1500) };
            }
            try {
                const out = (0, node_child_process_1.execFileSync)(zigBinary, ['test', 'spec_harness.zig'], {
                    cwd: workspaceDir,
                    encoding: 'utf8',
                    stdio: ['ignore', 'pipe', 'pipe'],
                });
                return { J: 1.0, stage: 'passed_all', report: out.slice(0, 800) };
            }
            catch (e) {
                const stderr = String(e.stderr || '');
                let score = 0.40;
                const m = stderr.match(/OOM_REPORT\|passed=(\d+)\|total=(\d+)\|leaks=(\d+)/);
                if (m && Number(m[3]) === 0) {
                    const p = Number(m[1]), t = Number(m[2]);
                    score += 0.25 * (t > 0 ? p / t : 1.0);
                }
                if (stderr.includes('01_inv...OK'))
                    score += 0.25;
                if (stderr.includes('03_neg...OK'))
                    score += 0.10;
                return { J: Number(score.toFixed(4)), stage: 'runtime_or_oom_fail', stderr: stderr.slice(0, 1500) };
            }
        },
    });
}
