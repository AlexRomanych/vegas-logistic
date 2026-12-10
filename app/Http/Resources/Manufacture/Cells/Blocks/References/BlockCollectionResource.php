<?php
/** @noinspection PhpUndefinedFieldInspection */

namespace App\Http\Resources\Manufacture\Cells\Blocks\References;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class BlockCollectionResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id'           => $this->id,
            'code_1c'      => $this->code_1c,
            'name'         => $this->name,
            'unit'         => $this->unit,
            'kdb'          => $this->kdb,
            'kdb_id'       => optional($this->whenLoaded('kdbDoc'))->id,
            'line'         => $this->line,
            'line_alt'     => $this->line_alt,
            'line_alt_2'   => $this->line_alt_2,
            'priority'     => $this->priority,
            'priority_2'   => $this->priority_2,
            'priority_3'   => $this->priority_3,
            'active'       => $this->active,
            'description'  => $this->description,
            'height'       => $this->height,
            'length'       => $this->length,
            'productivity' => $this->productivity,
            'own'          => $this->own,
            'shown'        => $this->shown,
            'blocks'       => BlockResource::collection($this->whenLoaded('blocks')),
            //'kdb'          => $this->kdb,
            //'status'      => $this->status,
            //'comment'     => $this->comment,
            //'note'        => $this->note,
            //'meta'        => $this->meta,
            //'color'       => $this->color,
            //'created_at'  => $this->created_at,
            //'updated_at'  => $this->updated_at,

            //'_' => parent::toArray($request),
        ];
    }
}
