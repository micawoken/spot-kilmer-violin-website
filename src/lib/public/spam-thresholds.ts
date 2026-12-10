/**
 * lib/public/spam-thresholds.ts
 *
 * Contact-form spam score thresholds, shared by the submit endpoint and the admin inbox
 *
 * Copyright (C) 2026 Michael Wong.
 *
 * This file is part of the spot-kilmerviolin-website program, available at
 * https://github.com/micawoken/spot-kilmerviolin-website.
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU Affero General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or (at your
 * option) any later version.
 *
 * This license is also subject to additional terms as specified in the README.md.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
 * GNU Affero General Public License for more details.
 *
 * You should have received a copy of the GNU Affero General Public License
 * along with this program. If not, see <https://www.gnu.org/licenses/>.
 */

/**
 * Score at which a response counts as likely spam: hidden by the inbox filter and evictable while unread
 * when the queue is full. The queue trigger repeats this literal; keep `trg_contact_responses_queue_limit`
 * in step
 */
export const LIKELY_SPAM_SCORE = 30

/** Score at which a submission is discarded without being stored */
export const DISCARD_SPAM_SCORE = 60
